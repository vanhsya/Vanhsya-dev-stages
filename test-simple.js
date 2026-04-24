#!/usr/bin/env node

/**
 * Simple test script to validate GitHub API functionality
 */

async function testGitHubAPI() {
  console.log('🚀 Starting GitHub API validation tests...\n');

  // Test 1: Test with valid public repository
  console.log('✅ Test 1: Testing with valid public repository (facebook/react)...');
  try {
    const response = await fetch('https://api.github.com/repos/facebook/react/pulls?state=open&per_page=1');
    console.log(`Response status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log(`Successfully fetched ${data.length} pull request(s)`);
      console.log('✅ Valid repository test: PASSED');
    } else {
      const errorData = await response.json();
      console.log(`❌ API error: ${errorData.message}`);
    }
  } catch (error) {
    console.log(`❌ Network error: ${error.message}`);
  }
  console.log('');

  // Test 2: Test with non-existent repository
  console.log('🔍 Test 2: Testing with non-existent repository...');
  try {
    const response = await fetch('https://api.github.com/repos/nonexistent-owner/nonexistent-repo/pulls?state=open');
    console.log(`Response status: ${response.status}`);
    
    if (response.ok) {
      console.log('❌ Unexpected success - repository should not exist');
    } else {
      const errorData = await response.json();
      console.log(`Expected error: ${errorData.message}`);
      console.log('✅ Non-existent repository test: PASSED (properly handled)');
    }
  } catch (error) {
    console.log(`❌ Network error: ${error.message}`);
  }
  console.log('');

  // Test 3: Test repository validation
  console.log('🔧 Test 3: Testing repository validation...');
  try {
    const response = await fetch('https://api.github.com/repos/facebook/react');
    console.log(`Response status: ${response.status}`);
    
    if (response.ok) {
      const repoData = await response.json();
      console.log(`Repository validated: ${repoData.full_name}`);
      console.log(`Description: ${repoData.description}`);
      console.log(`Stars: ${repoData.stargazers_count}`);
      console.log('✅ Repository validation test: PASSED');
    } else {
      const errorData = await response.json();
      console.log(`❌ Validation error: ${errorData.message}`);
    }
  } catch (error) {
    console.log(`❌ Network error: ${error.message}`);
  }
  console.log('');

  // Test 4: Check current Git remote configuration
  console.log('📁 Test 4: Checking current Git remote configuration...');
  const { execSync } = require('child_process');
  try {
    const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    console.log(`Remote origin URL: ${remoteUrl}`);
    
    // Parse GitHub URL
    const githubMatch = remoteUrl.match(/github\.com[:/]([^/]+)\/([^/.]+)/);
    if (githubMatch) {
      const [, owner, repo] = githubMatch;
      console.log(`Parsed owner: ${owner}, repository: ${repo}`);
      
      // Test if this repository exists
      try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
        console.log(`Repository API response: ${response.status}`);
        
        if (response.ok) {
          console.log('✅ Current repository is accessible via GitHub API');
        } else if (response.status === 404) {
          console.log('⚠️  Current repository not found on GitHub (might be private or non-existent)');
        } else if (response.status === 401) {
          console.log('🔒 Current repository requires authentication (private repository)');
        }
      } catch (error) {
        console.log(`❌ Error checking current repository: ${error.message}`);
      }
    } else {
      console.log('ℹ️  Current remote is not a GitHub repository');
    }
  } catch (error) {
    console.log('⚠️  No Git remote origin configured or not a GitHub repository');
  }
  console.log('');

  console.log('✨ All tests completed!');
}

// Run tests
testGitHubAPI().catch(error => {
  console.error('❌ Test suite failed with error:', error);
  process.exit(1);
});