var https = require("https");
var lambdaRestClient = require("@lambdatest/node-rest-client");
var lambdaCredentials = {
  username: process.env.LT_USERNAME,
  accessKey: process.env.LT_ACCESS_KEY
};
var lambdaAutomationClient = lambdaRestClient.AutomationClient(
  lambdaCredentials
);
module.exports = {
  "@tags": ["test"],
  Google: async function(client) {
    await client
      .url("https://www.testmuai.com/selenium-playground/todo-app/")
      .waitForElementVisible("li.todo-item:nth-child(1) > input", 10000);

    // The page is server-rendered, so it is visible before it reacts to clicks. The counter
    // only changes once the app is ready, so click the first item until it does.
    // Keep this test async: otherwise execute() does not return the script's result here.
    await client.waitUntil(async function() {
      const ready = await client.execute(function() {
        var counted = function() {
          return document.querySelector("header h2 + p").textContent.indexOf("4 of 5") !== -1;
        };
        if (!counted()) {
          document.querySelector("li.todo-item:nth-child(1) > input").click();
        }
        return counted();
      });
      return ready === true;
    }, 20000, 500, "ToDo app did not become interactive");

    // Check the counter after every step, so a lost click is reported where it happens
    for (let n = 2; n <= 5; n++) {
      await client
        .click(`li.todo-item:nth-child(${n}) > input`)
        .assert.textContains("header h2 + p", n < 5 ? `${5 - n} of 5 tasks remaining` : "All tasks completed");
    }

    // Add 20 items and check each one
    for (let n = 6; n <= 25; n++) {
      await client
        .setValue("#sampletodotext", "Hypertest LambdaTest")
        .click("#addbutton")
        .assert.textContains(`li.todo-item:nth-child(${n}) > span`, "Hypertest LambdaTest")
        .assert.textContains("header h2 + p", `1 of ${n} tasks remaining`)
        .click(`li.todo-item:nth-child(${n}) > input`)
        .assert.textContains("header h2 + p", "All tasks completed");
    }

    await client.assert.elementsCount("li.todo-item", 25);
    await client.end();
  },
  after: function(browser) {
    console.log("Closing down...");
  },

};
