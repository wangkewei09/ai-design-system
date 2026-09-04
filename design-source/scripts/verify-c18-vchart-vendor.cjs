"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const vendorDirectory = path.resolve(__dirname, "../vendor/@visactor/vchart/2.1.6");
const artifactPath = path.join(vendorDirectory, "vchart.min.js");
const expected = {
  size: 2483451,
  sha256: "cca8c112d2b9df6f5417e4327b73d921bc8dbda1fe8c553b4074a64a3b93d87c",
  sha512: "b48f2ecfcc7abd75a749d7d9d0e736712ef2ab16ee158d422d5caca8185e575cc7d7e2e87dafc755814077b18ad5021d94e15537b56eea42d70e8bec8b1dcd53"
};
const allowedFiles = ["LICENSE", "NOTICE.md", "vchart.min.js"];
const forbiddenPackages = ["@visactor/vchart-extension", "vchart-svg-plugin", "@visactor/react-vchart"];

const files = fs.readdirSync(vendorDirectory).sort();
const contents = fs.readFileSync(artifactPath);
const sha256 = crypto.createHash("sha256").update(contents).digest("hex");
const sha512 = crypto.createHash("sha512").update(contents).digest("hex");
const text = contents.toString("utf8");
const errors = [];

if (JSON.stringify(files) !== JSON.stringify(allowedFiles)) errors.push(`unexpected vendor files: ${files.join(", ")}`);
if (contents.byteLength !== expected.size) errors.push(`size ${contents.byteLength} !== ${expected.size}`);
if (sha256 !== expected.sha256) errors.push(`SHA-256 ${sha256} !== ${expected.sha256}`);
if (sha512 !== expected.sha512) errors.push(`SHA-512 ${sha512} !== ${expected.sha512}`);
forbiddenPackages.forEach(name => { if (text.includes(name)) errors.push(`forbidden package reference: ${name}`); });

const result = {
  status: errors.length ? "FAIL" : "PASS",
  package: "@visactor/vchart@2.1.6",
  artifact: path.relative(path.resolve(__dirname, ".."), artifactPath),
  size: contents.byteLength,
  sha256,
  sha512,
  allowedFiles,
  forbiddenPackagesFound: forbiddenPackages.filter(name => text.includes(name)),
  errors
};

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
if (errors.length) process.exitCode = 1;
