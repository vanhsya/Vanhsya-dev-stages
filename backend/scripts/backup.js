const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

class DatabaseBackup {
  constructor() {
    this.backupDir = process.env.BACKUP_DIR || './backups';
    this.mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/vanhsya_dev';
    this.retentionDays = parseInt(process.env.BACKUP_RETENTION_DAYS) || 30;
  }

  async createBackup() {
    try {
      // Ensure backup directory exists
      if (!fs.existsSync(this.backupDir)) {
        fs.mkdirSync(this.backupDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupPath = path.join(this.backupDir, `vanhsya-backup-${timestamp}`);

      console.log(`Creating backup at: ${backupPath}`);

      // Create mongodump command
      const command = `mongodump --uri="${this.mongoUri}" --out="${backupPath}"`;

      return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
          if (error) {
            console.error('Backup failed:', error);
            reject(error);
            return;
          }

          console.log('Backup completed successfully');
          console.log('Output:', stdout);

          // Compress backup
          this.compressBackup(backupPath)
            .then(() => {
              // Clean up old backups
              this.cleanupOldBackups();
              resolve(backupPath);
            })
            .catch(reject);
        });
      });
    } catch (error) {
      console.error('Backup creation failed:', error);
      throw error;
    }
  }

  async compressBackup(backupPath) {
    return new Promise((resolve, reject) => {
      const tarCommand = `tar -czf "${backupPath}.tar.gz" -C "${path.dirname(backupPath)}" "${path.basename(backupPath)}"`;
      
      exec(tarCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Compression failed:', error);
          reject(error);
          return;
        }

        // Remove uncompressed directory
        exec(`rm -rf "${backupPath}"`, (rmError) => {
          if (rmError) {
            console.warn('Failed to remove uncompressed backup:', rmError);
          }
          console.log(`Backup compressed: ${backupPath}.tar.gz`);
          resolve();
        });
      });
    });
  }

  async restoreBackup(backupPath) {
    try {
      console.log(`Restoring backup from: ${backupPath}`);

      // Extract if compressed
      if (backupPath.endsWith('.tar.gz')) {
        const extractPath = backupPath.replace('.tar.gz', '');
        await this.extractBackup(backupPath, extractPath);
        backupPath = extractPath;
      }

      const command = `mongorestore --uri="${this.mongoUri}" --drop "${backupPath}"`;

      return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
          if (error) {
            console.error('Restore failed:', error);
            reject(error);
            return;
          }

          console.log('Restore completed successfully');
          console.log('Output:', stdout);
          resolve();
        });
      });
    } catch (error) {
      console.error('Backup restore failed:', error);
      throw error;
    }
  }

  async extractBackup(compressedPath, extractPath) {
    return new Promise((resolve, reject) => {
      const tarCommand = `tar -xzf "${compressedPath}" -C "${path.dirname(extractPath)}"`;
      
      exec(tarCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Extraction failed:', error);
          reject(error);
          return;
        }

        console.log(`Backup extracted to: ${extractPath}`);
        resolve();
      });
    });
  }

  cleanupOldBackups() {
    try {
      const files = fs.readdirSync(this.backupDir);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - this.retentionDays);

      files.forEach(file => {
        const filePath = path.join(this.backupDir, file);
        const stats = fs.statSync(filePath);

        if (stats.mtime < cutoffDate) {
          fs.unlinkSync(filePath);
          console.log(`Deleted old backup: ${file}`);
        }
      });
    } catch (error) {
      console.error('Cleanup failed:', error);
    }
  }

  async scheduleBackups() {
    const cron = require('node-cron');
    
    // Daily backup at 2 AM
    cron.schedule('0 2 * * *', async () => {
      console.log('Starting scheduled backup...');
      try {
        await this.createBackup();
        console.log('Scheduled backup completed');
      } catch (error) {
        console.error('Scheduled backup failed:', error);
      }
    });

    console.log('Backup scheduler started - Daily backups at 2 AM');
  }
}

// CLI usage
if (require.main === module) {
  const backup = new DatabaseBackup();
  const command = process.argv[2];

  switch (command) {
    case 'create':
      backup.createBackup()
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
      break;
    
    case 'restore':
      const backupPath = process.argv[3];
      if (!backupPath) {
        console.error('Please provide backup path');
        process.exit(1);
      }
      backup.restoreBackup(backupPath)
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
      break;
    
    case 'schedule':
      backup.scheduleBackups();
      break;
    
    default:
      console.log('Usage: node backup.js [create|restore <path>|schedule]');
      process.exit(1);
  }
}

module.exports = DatabaseBackup;