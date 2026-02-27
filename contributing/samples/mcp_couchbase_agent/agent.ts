/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
import {LlmAgent, MCPToolset} from '@google/adk';
import 'dotenv/config';

const CB_CONNECTION_STRING =
  process.env.CB_CONNECTION_STRING || 'couchbase://localhost';
const CB_USERNAME = process.env.CB_USERNAME || 'Administrator';
const CB_PASSWORD = process.env.CB_PASSWORD || 'password';

export const rootAgent = new LlmAgent({
  model: 'gemini-2.5-flash',
  name: 'couchbase_agent',
  description:
    'An agent that interacts with Couchbase databases using the Couchbase MCP server.',
  instruction:
    'You are a Couchbase database assistant. ' +
    'Use the provided tools to check cluster health, explore the data ' +
    'model (buckets, scopes, collections, and document schemas), ' +
    'run SQL++ queries, and perform key-value document operations. ' +
    'The database is in read-only mode. Use SQL++ syntax (not standard ' +
    'SQL) for queries. Always discover the data model before writing ' +
    'queries. Ask clarifying questions when unsure about bucket, scope, ' +
    'or collection names.',
  tools: [
    new MCPToolset({
      type: 'StdioConnectionParams',
      serverParams: {
        command: 'uvx',
        args: ['couchbase-mcp-server'],
        env: {
          CB_CONNECTION_STRING: CB_CONNECTION_STRING,
          CB_USERNAME: CB_USERNAME,
          CB_PASSWORD: CB_PASSWORD,
          CB_MCP_READ_ONLY_MODE: 'true',
        },
      },
    }),
  ],
});
