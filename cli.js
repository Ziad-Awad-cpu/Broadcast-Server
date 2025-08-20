#!/usr/bin/env node
const { program } = require("commander");
const { startServer } = require("./server");
const { startClient } = require("./client");

program
  .command("start")
  .description("Start the broadcast server")
  .option("-p, --port <number>", "Port to run the server on", 8080)
  .action((options) => {
    startServer(options.port);
  });

program
  .command("connect")
  .description("Connect as a client")
  .option("-p, --port <port>", "Port number", 8080)
  .option("-u, --username <username>", "Set your username", "Anonymous")
  .action((options) => {
    startClient(options.port, options.username);
  });

program.parse(process.argv);
