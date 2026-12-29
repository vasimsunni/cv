# Vasim Sunni

**Software Architect | Technical Lead | .NET, FinTech & Capital Markets | AI-Assisted Engineering**

Dubai, United Arab Emirates · [Email](mailto:sunni.vasim@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vasim-sunni/) · [GitHub](https://github.com/vasimsunni)

[**View the interactive CV**](https://vasimsunni.github.io/cv/) · [**Read the PDF**](Vasim-Sunni-CV.pdf) · [Selected architecture projects](#selected-architecture-projects)

## Professional summary

Software Architect and technical lead with 14 years designing .NET systems for capital markets, banking and enterprise clients. I define service boundaries, data ownership and API contracts, including how transactions recover from partial failures.

At xCube, I designed the real-time market data architecture and led backend integrations with StockGro and Emirates NBD. I previously led 13 developers at Timeline and designed an API platform at EdAid that processed over a million financial transactions a year.

I use OpenAI Codex and Claude daily to compare designs, generate code and tests, and cross-check proposed changes. I make the key architectural decisions, personally review the code and verify its behaviour against business rules before release.

## Professional experience

### xCube — Senior Software Engineer

Dubai, UAE · 2025 – Present

- Take ownership of assigned backend solutions from requirements and database design through API contracts, implementation, user acceptance testing (UAT) and release. Coordinate deployment decisions with the infrastructure team.
- Proposed and designed xCube Stream, the WebSocket service behind the mobile app’s live market data. Built a socket playground so client developers could subscribe to instruments, inspect updates and test integrations independently.
- Introduced Docker, Redis and Elasticsearch at xCube and implemented the first use cases. Other developers adopted them for deployment, caching and diagnostics across their projects.
- Served as the primary backend contact for StockGro and led the Emirates NBD Instant Deposit integration. Worked directly with partner engineers on API behaviour, test scenarios and production readiness.
- Built the ADX IPO integration, improved the DFM workflow and introduced batch processing with selective retries for Flagright AML screening.
- Worked with Trading and Market Making to define and verify investment performance calculations. Produce and review monthly TWR reports.
- Updated UAE PASS authentication to meet new security requirements and designed a mobile account recovery workflow using shared Redis session state and controlled retries.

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

## Selected architecture projects

### xCube Stream

I proposed and designed the WebSocket service that supplies all live market data to xCube’s mobile app. Screens subscribe to prices, order books and top movers through one interface. Stream manages access, calculates rankings and distributes updates.

**Shared subscriptions**

Each gateway instance shares one upstream subscription among investors following the same instrument. A new subscriber receives the latest available snapshot, so the screen can show a price even before the next trade. Stream restores subscriptions when the feed reconnects.

**A second use for the feed**

I designed Stream to retain selected bond prices in Redis. The market data API consults Redis only when a primary quote is missing, preserving valid quotes from the original source.

![The gateway reuses an active upstream subscription on the same instance. Otherwise it subscribes to the feed. Both paths deliver an available snapshot and subsequent updates.](charts/stream.svg)

*.NET 8 · WebSockets · YARP · Redis · Elasticsearch*

### Emirates NBD Instant Deposit

Instant Deposit lets investors fund their xCube trading accounts through Emirates NBD. I led the backend integration from virtual account design to production launch, working directly with the bank’s engineers.

**Automatic matching**

The wallet uses the virtual account to identify the investor, checks the sender and routes eligible transfers for credit. I refined the matching rules to handle abbreviated names while preserving sender checks.

**Two records can describe one transfer**

A bank notification can arrive after the operations team has credited a manual deposit. I added a review step where staff can check account history and link the notification to the existing credit. If posting fails, the wallet can retry that step after confirming the outcome.

![Review exceptions and link an existing deposit if applicable. Eligible deposits go to brokerage posting. Confirm the posting outcome before retrying a failure.](charts/deposits.svg)

*.NET · REST APIs · OAuth 2.0 · Mutual TLS*

### xCube Connect

xCube Connect lets customers of partner platforms trade on UAE exchanges through xCube. I extended the original iVestor integration for StockGro. As their primary backend contact, I defined API contracts and worked with their engineers to test account linking, trading and wallet access.

**Account selection before the order query**

I moved the permission check ahead of the order query. Connect sends only eligible linked accounts to the order service and skips the call when none qualify.

**One policy across the trading journey**

An investor may have access to two exchanges through xCube and just one through a partner. I applied the same rule to order actions, open orders and execution history so each view reflects what that partner can offer.

![The partner channel and linked investor determine which accounts can access each exchange. Empty scope stops the query. Eligible accounts constrain the downstream request.](charts/connect.svg)

*ASP.NET Core · OpenAPI · OAuth 2.0 · SQL Server*

### ADX and DFM IPO subscriptions

The xCube IPO service lets investors subscribe to public offerings, track allocations and receive refunds. I built the Abu Dhabi Securities Exchange (ADX) integration from scratch, worked directly with ADX through launch and refactored the existing Dubai Financial Market (DFM) integration.

**A common workflow for investors**

I separated the steps an investor goes through from the messages each exchange expects. The shared workflow checks the investor number and eligibility, then blocks the funds needed for the subscription.

**A separate contract for each exchange**

Each integration translates its exchange’s requests and status updates. After allocation, the common workflow handles refunds and investor notifications. That separation lets us change how one exchange reports an allocation without rewriting the refund logic for both.

![Shared investor checks lead to exchange-specific processing. Both exchanges return status and allocation data to the common workflow.](charts/ipo.svg)

*.NET · RabbitMQ · Redis · SQL Server*

### Investment performance and reporting

I designed xCube’s profit and loss (P&L) and time-weighted return (TWR) calculations with the Trading and Market Making teams. The reports separate investment gains from changes in the cash and shares an investor holds.

**Accounting for share transfers**

Moving shares into an account raises its value even if prices stay flat. I corrected how the calculation reads transfer direction from Oracle and defined the opening balance rules for accounts with no previous closing valuation.

**Daily checks support monthly reporting**

I verified earnings by hand before building daily checks into the TWR job. The P&L job can catch up the day after a missed run. I produced the 2025 year-end P&L reports and verify the monthly TWR reports before sharing them.

![Classify external cash and share movements separately from changes in the value of investments. Verify daily earnings before reporting period returns.](charts/returns.svg)

*Oracle · Dapper · .NET background services · Excel*

### Flagright AML integration

I built xCube’s Flagright integration for anti-money laundering (AML) screening across onboarding, deposits, withdrawals and orders. I later replaced one API call per record with batch submissions.

**Individual results within a batch**

A batch can reach Flagright successfully while individual records still need attention. I matched each result to its original record so the service knows which items are complete, which can be retried and which need review.

**Retry only what needs another attempt**

If one customer record fails, the next pass can resubmit just that record within the provider’s rate limits. The integration makes fewer API calls and avoids screening the accepted customers again.

![Match individual results to the submitted batch. Keep accepted records complete, retry eligible failures and review unresolved results before any replay.](charts/aml.svg)

*.NET 10 · REST APIs · Entity Framework Core · Dapper*

## AI-assisted engineering

**From design to code** — I use OpenAI Codex and Claude daily to explore design options, generate code and draft tests. For xCube Stream, I defined the service boundaries, subscription behaviour and recovery rules. AI agents generated the implementation. I made the architectural decisions and personally reviewed the code.

**Checking against live behaviour** — I often ask a second agent to challenge an implementation. For Stream, I compared the market feed, the messages in the socket playground and the rankings in the app. That comparison exposed errors in how the service selected and scaled values for top movers.

**Verifying reports and diagnostics** — I use ChatGPT as a second check on monthly TWR reports and verify the results myself. For AI-assisted diagnostics, I defined data masking and query controls for Model Context Protocol (MCP) tools that analyse Elasticsearch logs. I count distinct requests to avoid counting repeated log entries as separate incidents.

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
