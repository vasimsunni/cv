# Vasim Sunni

**Software Architect | Technical Lead | .NET, FinTech & Capital Markets | AI-Assisted Engineering**

Dubai, United Arab Emirates · [Email](mailto:sunni.vasim@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vasim-sunni/) · [GitHub](https://github.com/vasimsunni)

[**View the interactive CV**](https://vasimsunni.github.io/cv/) · [**Read the PDF**](Vasim-Sunni-CV.pdf) · [Architecture decisions](#architecture-decisions)

## Professional summary

Software Architect and technical lead with 14 years designing .NET systems for capital markets, banking and enterprise clients. I define service boundaries, data ownership and API contracts, including how transactions recover from partial failures.

At xCube, I designed the real-time market data architecture and led backend integrations with StockGro and Emirates NBD. I previously led 13 developers at Timeline and designed an API platform at EdAid that processed over a million financial transactions a year.

I use OpenAI Codex and Claude daily to compare designs, generate code and tests, and cross-check proposed changes. I make the key architectural decisions, personally review the code and verify its behaviour against business rules before release.

## Professional experience

### xCube — Senior Software Engineer

Dubai, UAE · 2025 – Present

- Own backend design for assigned trading and banking integrations, from database models and API contracts to implementation, testing and deployment with the infrastructure team.
- Conceived and designed xCube Stream, the WebSocket service that delivers all live market data to the mobile app through a single subscription interface. This removed the need for the app to connect directly to external market data providers.
- Directed AI coding agents to implement Stream. Reviewed generated code and verified results against the market data feed.
- Led backend integration with StockGro, defining account linking, trading permissions and wallet access in xCube Connect.
- Led backend design and delivery of Emirates NBD Instant Deposit, from virtual account design to production rollout.
- Designed the ADX IPO integration and reworked DFM processing to share a common workflow while isolating exchange-specific rules.
- Designed profit and loss (P&L) and time-weighted return (TWR) engines with the Trading and Market Making teams.
- Introduced Docker, Redis and Elasticsearch for service deployment, caching and diagnostics. Other developers adopted all three.
- Specified data masking and query controls for AI-assisted diagnostics using the Model Context Protocol (MCP) and Elasticsearch.
- Updated the existing UAE PASS integration to meet new sign-in security requirements and limit the identity data returned during onboarding.
- Designed a password recovery workflow with shared Redis session state, controlled retries and localised responses for mobile clients.

### EdAid FinTech Ltd — Senior Software Engineer

Dubai, UAE · 3 Years, 8 Months

- Designed the EdAid API platform from scratch using .NET microservices that processed 1M+ financial transactions a year.
- Separated recurring processing from customer requests with Azure WebJobs and backend APIs, reducing manual work by 30%.
- Integrated Stripe, GoCardless and Plaid into payment workflows serving 12,000+ students with 99.9% payment accuracy.
- Defined how payment services exchange events through RabbitMQ and MassTransit so background processing could run asynchronously.
- Earned recognition from the CEO and senior management for the launch of the API platform.
- Reviewed service designs and code, mentored junior engineers, conducted technical interviews and led production deployments.

### Timeline Technology Solutions — Senior .NET Project Lead

Dubai, UAE · 3 Years, 6 Months

- Led 13 developers across internal and offshore teams, guiding architecture and delivery for government and enterprise clients.
- Worked with clients to define requirements and translated them into solution designs, product demonstrations and release plans.
- Introduced Clean Architecture and reusable design patterns so teams could add features without redesigning shared components.
- Established CI/CD and mandatory pull request reviews before user acceptance testing (UAT) and release, reducing production defects.
- Coached junior developers through hands-on frontend and backend design sessions and conducted technical interviews.
- Designed payment integrations with PayKii, Ding, EPay and Braintree for enterprise applications.
- Improved legacy application performance by up to 25%.

### Twin Infosys Solutions — Full-Stack .NET Developer

India · 5 Years

- Developed enterprise applications using ASP.NET MVC, Web API, Angular and SQL Server.
- Built content management systems and administrative portals with jQuery, Bootstrap, HTML and CSS.
- Maintained existing systems and delivered features across the web, API and database layers.

## Architecture decisions

### xCube Stream

**Sharing a market feed across mobile clients**

The mobile app once depended on a third-party feed for prices, order books and top movers. I designed a WebSocket gateway that now supplies all of the app’s live market data.

![The gateway reuses an active upstream subscription on the same instance. Otherwise it subscribes to the feed. Both paths deliver an available snapshot and subsequent updates.](charts/stream.svg)

**Subscription ownership** — Each gateway instance tracks which clients follow an instrument. It reuses an active feed subscription or opens one for the first subscriber. The backend enforces access rules and calculates rankings.

**Recovery and verification** — A reverse proxy can route a connection, but it cannot restore subscription state. Stream restores subscriptions after a feed interruption and sends an available snapshot before live updates. I built a socket playground to compare what clients received with the feed.

*.NET 8 · WebSockets · YARP · Redis · Elasticsearch*

### Emirates NBD Instant Deposit

**Preventing a second credit when a notification arrives late**

I led the backend integration with Emirates NBD from virtual account design through UAT and production rollout. The critical distinction was between receiving a bank notification and confirming the brokerage credit.

![Review exceptions and link an existing deposit if applicable. Eligible deposits go to brokerage posting. Confirm the posting outcome before retrying a failure.](charts/deposits.svg)

**Separate receipt from posting** — The wallet records the notification and checks the sender and account. If a customer has already made a manual deposit for the same transfer, operations staff can link the two records after reviewing the account history.

**Safe recovery** — An approved deposit proceeds to brokerage posting. A confirmed failure can be retried at that step. If the outcome is unclear, the first question is whether the account has already been credited.

*.NET · REST APIs · OAuth 2.0 · Mutual TLS*

### xCube Connect

**Applying exchange permissions before querying orders**

I extended an existing iVestor integration for StockGro and served as its primary backend contact. I worked with their engineers on account linking, API contracts and integration tests for UAE trading.

![The partner channel and linked investor determine which accounts can access each exchange. Empty scope stops the query. Eligible accounts constrain the downstream request.](charts/connect.svg)

**Where to enforce access** — Filtering a response after retrieving every order would bring unrelated records into the partner request. I moved the decision ahead of the query. Connect passes only eligible accounts to the order service and skips the query when none qualify.

**Consistent policy** — The same partner and exchange rules apply to order actions, open orders and execution history. The wallet retains responsibility for withdrawal debits across channels.

*ASP.NET Core · OpenAPI · OAuth 2.0 · SQL Server*

### ADX and DFM subscriptions

**Supporting two exchanges without duplicating the IPO lifecycle**

I built the Abu Dhabi Securities Exchange (ADX) IPO integration and refactored the existing Dubai Financial Market (DFM) implementation. I worked directly with ADX on requirements, API tests and launch.

![Shared investor checks lead to exchange-specific processing. Both exchanges return status and allocation data to the common workflow.](charts/ipo.svg)

**What the exchanges share** — Both workflows need an investor number, an eligibility check and a way to block funds for a subscription. I kept those responsibilities in the common workflow.

**What stays separate** — The exchange integrations translate requests and status responses for their own contracts. Once allocation results arrive, the shared workflow handles refunds and investor notifications. This keeps a change to one exchange’s contract local to its integration.

*.NET · RabbitMQ · Redis · SQL Server*

### Investment performance

**Distinguishing portfolio growth from money moving in**

I designed the profit and loss (P&L) and time-weighted return (TWR) calculations with Trading and Market Making. An incoming share transfer increases portfolio value even when the market price is unchanged.

![Classify external cash and share movements separately from changes in the value of investments. Verify daily earnings before reporting period returns.](charts/returns.svg)

**Financial correctness** — I corrected how the Oracle data mapped incoming and outgoing shares and handled accounts with no prior closing valuation. I checked the earnings by hand before adding daily verification to the TWR job.

**Reporting and recovery** — The P&L job checks the prior period so it can recover a missed run the following day. I produced the 2025 year-end P&L reports and continue to verify monthly TWR reports, using ChatGPT as an additional check.

*Oracle · Dapper · .NET background services · Excel*

### Flagright screening

**Recovering individual records from a partially successful batch**

I built the Flagright anti-money laundering (AML) integration for onboarding, deposits, withdrawals and orders. Sending one request per record generated unnecessary traffic as the workload grew.

![Match individual results to the submitted batch. Keep accepted records complete, retry eligible failures and review unresolved results before any replay.](charts/aml.svg)

**Batch submission** — I grouped records into batches and introduced rate-limit handling. Batching reduced the number of API calls, but a successful HTTP response alone could no longer establish that every record had been accepted.

**Record-level recovery** — The integration matches each result to its submitted record. It leaves accepted items alone, retries eligible failures and separates ambiguous outcomes for review. This avoids replaying an entire batch to recover one customer.

*.NET 10 · REST APIs · Entity Framework Core · Dapper*

## AI-assisted engineering

**Architecture and implementation** — I use OpenAI Codex and Claude daily to test design assumptions, generate implementation code and draft tests. For xCube Stream, I defined the architecture and directed the agents that generated the code. I reviewed the implementation and verified the resulting behaviour.

**Independent review** — I ask a second agent to challenge a change, then check it myself against the business rules. For example, comparing live market rankings with the app exposed selection and scaling errors that the automated tests had missed.

**Production diagnostics** — I defined query controls and data masking for Model Context Protocol (MCP) tools that analyse Elasticsearch logs. I check how many distinct requests were affected because a single request can produce multiple log entries.

## Technical skills

- **Software Architecture** — Solution Architecture, Distributed Systems, Microservices, Domain-Driven Design (DDD), Clean Architecture, CQRS, Design Patterns
- **Technical Leadership** — Architecture Reviews, Engineering Standards, Team Leadership, Mentoring, Technical Interviews, Partner Coordination, Release Planning
- **AI-Assisted Engineering** — OpenAI Codex, Claude, ChatGPT, AI Coding Agents, Prompt Engineering, Implementation Planning, Test Generation, Code Review
- **AI Integration & Validation** — Model Context Protocol (MCP), AI-Assisted Diagnostics, Log Redaction, Cross-Checking Generated Code, Business Rule Validation
- **Integration Architecture** — API Contracts, OpenAPI, API Versioning, Backward Compatibility, API Gateways, WebSockets, Event-Driven Architecture
- **Resilience & Data Consistency** — Idempotency, Reconciliation, Retry Policies, Distributed Caching, Rate Limiting, Fault Recovery, Batch Processing
- **FinTech & Capital Markets** — Brokerage, Market Data, IPOs, Portfolio Valuation, P&L, TWR, AML, KYC, Digital Wallets, Virtual Accounts, Payments
- **Backend & Messaging** — C#, .NET 8, .NET 10, ASP.NET Core, REST APIs, gRPC, RabbitMQ, MassTransit, YARP, SignalR, Background Services
- **Data Architecture** — SQL Server, Oracle, PostgreSQL, MongoDB, Cosmos DB, Redis, Entity Framework Core, Dapper, Data Modelling
- **Security & Identity** — OAuth 2.0, OpenID Connect, JWT, Mutual TLS (mTLS), Claims-Based Authorisation, Access Control, UAE PASS
- **Cloud & DevOps** — AWS (EC2, S3, Elastic Load Balancing), Docker, Kubernetes, Azure DevOps, GitHub Actions, CI/CD, Azure Key Vault
- **Observability** — Elasticsearch, Logstash, Kibana (ELK), Serilog, OpenTelemetry, AWS CloudWatch, Correlation IDs, Health Checks
- **Testing & Quality** — API Contract Testing, Integration Testing, Load Testing, xUnit, Moq, JMeter, Postman, Test-Driven Development (TDD)
- **Delivery Tools & Frontend** — Git, GitHub, Azure Repos, Jira, Confluence, Vue.js, Angular, React, Blazor, JavaScript, TypeScript

## Education

- Master of Science in Information Technology (MSc IT) - 2013 · Bhagwant University, India
- Bachelor in Computer Application (BCA) - 2011 · Saurashtra University, India

## Certifications

- .NET 8 Microservices – DDD, CQRS, Clean Architecture (2024)
- Microservices Observability & Monitoring (2024)
- IdentityServer4 OAuth2 & OpenID – Microservices Security (2024)
- Microsoft DevOps Engineer Challenge (2021)
- Web Technologies – Hasso Plattner Institute (2015)
