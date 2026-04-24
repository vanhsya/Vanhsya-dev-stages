#!/usr/bin/env ts-node

import { GitHubAPIClient } from './src/lib/git/githubClient.js';
import { validateRepository } from './src/lib/git/repositoryValidator.js';

/**
 * Test script to validate GitHub client functionality and repository configuration
 */

async function testGitHubClient() {
  console.log('🚀 Starting GitHub client validation tests...\n');

  // Test 1: Validate local repository configuration
  console.log('📁 Test 1: Validating local repository configuration...');
  const repoValidation = await validateRepository();
  console.log('Local repository validation result:');
  console.log(JSON.stringify(repoValidation, null, 2));
  console.log('');

  // Test 2: Test with invalid repository
  console.log('❌ Test 2: Testing with invalid repository (undefined/empty)...');
  const client = new GitHubAPIClient();
  
  // Test with undefined repository
  const undefinedResult = await client.fetchPullRequests('', '', 'open');
  console.log('Undefined repository result:');
  console.log(JSON.stringify(undefinedResult, null, 2));
  console.log('');

  // Test 3: Test with non-existent repository
  console.log('🔍 Test 3: Testing with non-existent repository...');
  const nonExistentResult = await client.fetchPullRequests('nonexistent-owner', 'nonexistent-repo', 'open');
  console.log('Non-existent repository result:');
  console.log(JSON.stringify(nonExistentResult, null, 2));
  console.log('');

  // Test 4: Test with valid public repository
  console.log('✅ Test 4: Testing with valid public repository (facebook/react)...');
  const validResult = await client.fetchPullRequests('facebook', 'react', 'open');
  console.log('Valid repository result:');
  console.log(JSON.stringify(validResult, null, 2));
  console.log('');

  // Test 5: Test repository validation
  console.log('🔧 Test 5: Testing repository validation function...');
  const validationResult = await client.validateRepository('facebook', 'react');
  console.log('Repository validation result:');
  console.log(JSON.stringify(validationResult, null, 2));
  console.log('');

  // Test 6: Test with private repository (if configured)
  console.log('🔒 Test 6: Testing with potential private repository...');
  const gitRemoteUrl = process.env.GIT_REMOTE_URL || '';
  if (gitRemoteUrl) {
    console.log(`Using remote URL: ${gitRemoteUrl}`);
    const urlMatch = gitRemoteUrl.match(/github\.com[:/]([^/]+)\/([^/.]+)/);
    if (urlMatch) {
      const [, owner, repo] = urlMatch;
      console.log(`Testing with owner: ${owner}, repo: ${repo}`);
      const privateResult = await client.fetchPullRequests(owner, repo, 'open');
      console.log('Private repository result:');
      console.log(JSON.stringify(privateResult, null, 2));
    } else {
      console.log('Could not parse GitHub URL from remote origin');
    }
  } else {
    console.log('No GIT_REMOTE_URL environment variable set, skipping private repository test');
  }
  console.log('');

  // Summary
  console.log('📊 Test Summary:');
  console.log('- Local repository validation:', repoValidation.isValid ? '✅ Valid' : '❌ Invalid');
  console.log('- Undefined repository handling:', undefinedResult.success === false ? '✅ Handled' : '❌ Not handled');
  console.log('- Non-existent repository handling:', nonExistentResult.success === false ? '✅ Handled' : '❌ Not handled');
  console.log('- Valid repository access:', validResult.success === true ? '✅ Successful' : '❌ Failed');
  console.log('- Repository validation function:', validationResult.valid === true ? '✅ Working' : '❌ Not working');
  
  console.log('\n✨ All tests completed!');
}

// Error handling wrapper
async function runTests() {
  try {
    await testGitHubClient();
  } catch (error) {
    console.error('❌ Test suite failed with error:', error);
    process.exit(1);
  }
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTests();
}

export { testGitHubClient };