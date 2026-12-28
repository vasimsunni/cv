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

- Own solution architecture for trading and banking integrations, from data models and API contracts to rollout with infrastructure engineers.
- Conceived and designed xCube Stream, the WebSocket service that delivers all live market data to the mobile app through a single subscription interface. This removed the need for the app to connect directly to external market data providers.
- Directed AI coding agents to implement Stream. Reviewed generated code and verified results against the market data feed.
- Led backend integration with StockGro, defining account linking, trading permissions and wallet access in xCube Connect.
- Led backend design and delivery of Emirates NBD Instant Deposit, from virtual account design to production rollout.
- Designed the ADX IPO integration and reworked DFM processing to share a common workflow while isolating exchange-specific rules.
- Designed profit and loss (P&L) and time-weighted return (TWR) engines with the Trading and Market Making teams.
- Introduced Docker, Redis and Elasticsearch for service deployment, caching and diagnostics. Other developers adopted all three.
- Specified data masking and query controls for AI-assisted diagnostics using the Model Context Protocol (MCP) and Elasticsearch.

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

I moved subscription handling, access checks and ranking rules into a WebSocket service. Each instance shares upstream subscriptions across clients. New subscribers get a snapshot before incremental updates arrive. The service now supplies all live market data for the mobile app. Clients can show prices before the next trade, and the gateway restores subscriptions after a feed interruption.

*WebSockets · YARP · Redis · Docker · Elasticsearch*

### Emirates NBD Instant Deposit

I designed the virtual account and deposit workflows with Emirates NBD. Acknowledging a notification and crediting a wallet are separate operations. A failed posting can be retried without replaying a completed credit. Delayed notifications are checked against manual deposits. Operations staff can review exceptions and trace the outcome of a credit.

*.NET · REST APIs · OAuth 2.0 · Mutual TLS*

### xCube Connect

I extended an existing partner API for StockGro and coordinated contracts and integration tests with their engineers. I challenged a proposal to filter orders after retrieval. Only eligible accounts are sent to the order service. The API coordinates partner requests, while the wallet owns withdrawal debits. That keeps financial rules consistent across channels.

*OpenAPI · ASP.NET Core · OAuth 2.0 · SQL Server*

### ADX and DFM IPOs

I designed the Abu Dhabi Securities Exchange integration and refactored the existing Dubai Financial Market implementation. The common workflow handles investor number registration, eligibility, subscriptions and fund blocking. Exchange-specific contracts stay separate from shared processing for status updates, allocations, refunds and notifications. I worked directly with ADX on testing and launch.

*.NET · RabbitMQ · Redis · SQL Server*

### Investment performance

I worked with Trading and Market Making to translate fees, transfers and opening balances into profit and loss (P&L) and time-weighted return (TWR) calculations. I verified earnings manually before adding daily checks to the scheduled workflow. The P&L job can recover a missed run. I produced year-end reports for 2025 and review monthly TWR calculations, using ChatGPT for an additional check.

*Oracle · Dapper · .NET background services · Excel*

### Flagright AML

I designed anti-money laundering (AML) processing for onboarding, deposits, withdrawals and orders. I replaced single-record requests with batch submissions and added rate-limit handling. Each result is reconciled separately. Confirmed failures can be retried selectively, while ambiguous results remain available for review.

*.NET 10 · REST APIs · Entity Framework Core · Dapper*

## AI-assisted engineering

- **Design & implementation** — I define service boundaries and failure scenarios, then direct coding agents to implement the design. For xCube Stream, I guided the generated implementation from initial architecture through validation.
- **Review & verification** — I use a second agent to review changes, then check the results myself. Comparing market rankings with live app behaviour exposed selection and scaling errors that automated tests missed.
- **Operational diagnostics** — I directed development of Model Context Protocol (MCP) tools for Elasticsearch. I defined masking rules and checks to distinguish affected requests from repeated log entries.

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
