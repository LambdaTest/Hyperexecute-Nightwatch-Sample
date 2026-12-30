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
  Google: function(client) {
    
    client
    
      .url("https://www.testmuai.com/selenium-playground/todo-app/")
      .waitForElementVisible("li.todo-item:nth-child(1) > input", 10000)
      // The page is server-rendered, so it is visible before it reacts to clicks. The counter
      // only changes once the app is ready, so click the first item until it does.
      .waitUntil(async function() {
        return await client.execute(function() {
          var counted = function() {
            return document.querySelector("header h2 + p").textContent.indexOf("4 of 5") !== -1;
          };
          if (!counted()) {
            document.querySelector("li.todo-item:nth-child(1) > input").click();
          }
          return counted();
        });
      }, 20000, 500, "ToDo app did not become interactive")
      .click("li.todo-item:nth-child(2) > input")
      .click("li.todo-item:nth-child(3) > input")
      .click("li.todo-item:nth-child(4) > input")
      .click("li.todo-item:nth-child(5) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .assert.textContains("li.todo-item:nth-child(6) > span", "Hypertest LambdaTest")
      .click("li.todo-item:nth-child(6) > input")


      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(7) > input")
      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(8) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(9) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(10) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(11) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(12) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(13) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(14) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(15) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(16) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(17) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(18) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(19) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(20) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(21) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(22) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(23) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(24) > input")

      .setValue("#sampletodotext", "Hypertest LambdaTest")
      .click("#addbutton")
      .click("li.todo-item:nth-child(25) > input")


      // 5 original items and 20 new ones; the counter becomes this message once all are checked
      .assert.elementsCount("li.todo-item", 25)
      .assert.textContains("header h2 + p", "All tasks completed")
    
      .end();
  },
  after: function(browser) {
    console.log("Closing down...");
  },

};
