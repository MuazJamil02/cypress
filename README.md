# Cypress Semester Project

This project contains end-to-end tests using [Cypress](https://www.cypress.io/) for testing web applications. The test suite is organized into multiple tasks covering different testing scenarios.

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone or navigate to the project directory:
   ```bash
   cd cypress-semester-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Tests

### Using Cypress UI (Interactive Mode)
To open the Cypress Test Runner and run tests interactively:

```bash
npx cypress open
```

This will open the Cypress UI where you can:
- View all test files
- Click on a test to run it
- Watch tests run in real-time
- See video recordings and screenshots

### Running Tests in Headless Mode
To run all tests from the command line without the UI:

```bash
npx cypress run
```

### Running Specific Test Files

Run tests from a specific task:

```bash
# Run Task 1 tests
npx cypress run --spec "cypress/e2e/task1/**/*.cy.js"

# Run Task 2 tests
npx cypress run --spec "cypress/e2e/task2/**/*.cy.js"
```

Run a single test file:

```bash
npx cypress run --spec "cypress/e2e/task1/form.cy.js"
```

### Running Tests in Specific Browser
Run tests in a specific browser:

```bash
# Chrome
npx cypress run --browser chrome

# Firefox
npx cypress run --browser firefox

# Edge
npx cypress run --browser edge
```

## Project Structure

```
cypress-semester-project/
├── cypress/
│   ├── e2e/                    # End-to-end test files
│   │   ├── task1/              # Task 1 tests
│   │   │   ├── form.cy.js      # Form testing
│   │   │   ├── login.cy.js     # Login functionality
│   │   │   └── navigation.cy.js # Navigation testing
│   │   └── task2/              # Task 2 tests
│   │       ├── alias.cy.js     # Alias usage tests
│   │       └── assertions.cy.js # Assertion examples
│   ├── fixtures/               # Test data and fixtures
│   │   └── example.json        # Sample JSON fixture
│   └── support/                # Support files and custom commands
│       ├── commands.js         # Custom Cypress commands
│       ├── customCommand.cy.js # Custom command tests
│       ├── e2e.js              # Global e2e configuration
│       └── hook.cy.js          # Hooks and setup/teardown
├── cypress.config.js           # Cypress configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Test Organization

### Task 1
- **form.cy.js**: Tests for form submission, validation, and input handling
- **login.cy.js**: Tests for user login functionality
- **navigation.cy.js**: Tests for page navigation and routing

### Task 2
- **alias.cy.js**: Tests demonstrating Cypress alias feature
- **assertions.cy.js**: Tests showcasing various assertion types

## Common Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npx cypress open` | Open Cypress UI for interactive testing |
| `npx cypress run` | Run all tests in headless mode |
| `npx cypress run --spec <path>` | Run specific test file(s) |
| `npx cypress run --browser <browser>` | Run tests in specific browser |
| `npx cypress run --headed` | Run tests in headless mode but display the browser |

## Debugging Tests

### Debug Mode
Run a specific test in debug mode:

```bash
npx cypress run --spec "cypress/e2e/task1/form.cy.js" --debug
```

### Using Chrome DevTools
When running in interactive mode, you can open Chrome DevTools:
1. Open Cypress UI
2. Press `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Option+I` (Mac)
3. Use the DevTools to inspect elements and debug

## Troubleshooting

### Tests not running
- Ensure all dependencies are installed: `npm install`
- Check that you're in the correct project directory
- Verify Node.js is installed: `node --version`

### Port conflicts
If you encounter port conflicts, Cypress will automatically use the next available port.

### Timeout issues
If tests timeout, you can increase the timeout in `cypress.config.js`:
```javascript
e2e: {
  requestTimeout: 10000,
  responseTimeout: 10000,
  commandTimeout: 5000,
  taskTimeout: 5000,
}
```

## Resources

- [Cypress Official Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)

## License

ISC
