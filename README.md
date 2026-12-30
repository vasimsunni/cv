# Vasim Sunni

**Software Architect | Technical Lead | .NET & Distributed Systems | AI Integration & Engineering**

Dubai, United Arab Emirates · [Email](mailto:sunni.vasim@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vasim-sunni/) · [GitHub](https://github.com/vasimsunni)

[**View the interactive CV**](https://vasimsunni.github.io/cv/) · [**Read the PDF**](Vasim-Sunni-CV.pdf) · [Software Architecture Case Studies](#software-architecture-case-studies)

## Professional summary

I judge a design by how easily the next engineer can change it. After 14 years of building .NET systems, I still enjoy sitting down with a junior developer to trace how a single change travels from the database through an API to the screen a customer sees.

[Explore the distributed .NET architecture](https://vasimsunni.github.io/cv/architecture.html) · Follow a transaction through service-owned databases, Redis caches and independent RabbitMQ queues.

## Professional experience

### xCube — Senior Software Engineer

Dubai, UAE · 2025 – Present

- Responsible for backend architecture and delivery of assigned trading and banking services, from database design and API contracts through testing and production release with the infrastructure team.
- Designed a TypeScript MCP server for Elasticsearch and demonstrated it to the CEO. Customer support now investigates routine failures directly in Claude, while engineers use it to trace requests and identify recurring errors.
- Technical scope includes xCube Stream, the StockGro expansion of xCube Connect and Emirates NBD Instant Deposit. Primary backend contact for StockGro, with direct coordination with Emirates NBD and ADX engineers through launch.
- A new anti-money laundering (AML) integration brings customer screening and real-time transaction monitoring into a single compliance workflow.
- A WebSocket playground lets mobile developers inspect subscriptions and compare market updates with the feed. Grouped Elasticsearch logs make individual deliveries easier to trace while reducing log volume.
- Other xCube teams adopted Docker for deployment, Redis for caching and Elasticsearch for diagnostics after the initial rollout.
- Reporting responsibilities include calculation reviews with Trading and Market Making, the 2025 year-end P&L reports and monthly TWR verification.
- Security work covers the UAE PASS sign-in update and a mobile account recovery workflow with shared Redis session state and controlled retries.

### EdAid FinTech Ltd — Senior Software Engineer

Dubai, UAE · 3 Years, 8 Months

- Shared .NET microservices supported student dashboards and partner portals and processed more than one million financial transactions a year. Stripe, GoCardless and Plaid integrations supported payments for 12,000+ students with 99.9% payment accuracy.
- Moving recurring work from customer requests to Azure WebJobs and backend APIs reduced manual work by 30%. RabbitMQ and MassTransit let payment services exchange events asynchronously.
- Technical responsibilities spanned the original API architecture, Vue.js dashboards, partner portals, code reviews, mentoring, technical interviews and production deployments.

### Timeline Technology Solutions — Senior .NET Project Lead

Dubai, UAE · 3 Years, 6 Months

- Technical leadership of 13 developers across internal and offshore teams delivering government and enterprise applications.
- Clean Architecture and shared design patterns let teams add features without redesigning common components. CI/CD and mandatory pull request reviews before user acceptance testing (UAT) helped reduce production defects.
- Client requirements shaped solution designs, demonstrations and release plans. Team development included hands-on frontend and backend mentoring and technical interviews.
- Government and enterprise projects included event coordination, content management and recruitment portals. Legacy application performance improved by up to 25%.

### Twin Infosys Solutions — Full-Stack .NET Developer

India · 5 Years

- Full-stack development of enterprise applications using ASP.NET MVC, Web API, Angular and SQL Server.
- Content management systems and administrative portals used jQuery, Bootstrap, HTML and CSS. Maintenance and feature delivery spanned the web, API and database layers.

## Software Architecture Case Studies

Selected architecture decisions across distributed systems, AI integration, payments and real-time applications.

### xCube Stream — WebSocket subscription management

The mobile app once depended directly on an external market data provider. A newly opened order book needed an initial price even when the market was idle.

**Shared upstream subscriptions**

xCube Stream validates the client and routes each instrument subscription to a local subscriber group. Each gateway instance maintains one upstream subscription per instrument and distributes the updates to all authorised subscribers.

**Snapshot delivery and feed recovery**

New subscribers receive the latest available snapshot before live updates. The gateway restores subscriptions after a feed interruption. All live prices, order books and market rankings in the app now use the same WebSocket interface.

![The gateway validates a WebSocket subscription, reuses or establishes an upstream feed for the instrument, then delivers a snapshot and subsequent updates to authorised subscribers.](charts/stream.svg)

*.NET 8 · WebSockets · YARP · Redis · Elasticsearch*

### MCP observability — Request correlation and incident analysis

Support teams needed an engineering ticket to investigate deposit, login and one-time password failures. Engineers also had to trace recurring errors across services whenever monitoring dashboards showed a spike.

**Scoped diagnostic access**

A TypeScript server gives Claude access to a defined set of Elasticsearch queries through the Model Context Protocol (MCP). Typed tools validate filters and time ranges. The server can match customer identifiers internally while limiting the response to relevant diagnostic fields.

**Request-level impact assessment**

Engineers can inspect a request timeline or estimate incident scope across the full reporting window. Aggregations group events by correlation ID and report missing IDs separately. Support can investigate routine failures directly and escalate cases that require technical intervention.

![Claude invokes typed MCP tools. A scoped Elasticsearch query returns either a correlated request timeline or an aggregate impact estimate. Response filters mask sensitive fields before review.](charts/mcp.svg)

*TypeScript · Node.js · Claude · MCP · Elasticsearch · Docker*

### EdAid student and partner platform — CQRS and asynchronous payment processing

Student balance enquiries must remain responsive while recurring payments and provider checks run in the background. Both student and partner portals depend on the same account data.

**Independent query and command paths**

The .NET API uses Command Query Responsibility Segregation (CQRS) to separate account reads from payment commands. RabbitMQ routes queued tasks to workers. Azure WebJobs handles recurring operations independently of the browser session.

**Operational scale**

The portals can return account data while payment processing continues. Automation reduced manual processing by 30% on a platform serving more than 12,000 students and handling over a million transactions a year.

![The shared API routes account queries to the read path and payment commands to background processing. RabbitMQ delivers queued work to workers independently of portal queries.](charts/portals.svg)

*.NET Core · Vue.js · CQRS · RabbitMQ · Azure WebJobs*

### Emirates NBD Instant Deposit — Virtual account reconciliation

A bank notification can arrive after the operations team has already credited a transfer manually. Posting the late notification as a new deposit would duplicate the credit.

**Notification and posting boundaries**

The wallet records the notification before requesting a credit. Virtual account mapping identifies the investor, and sender validation determines whether the transfer qualifies for automatic posting. Exceptions go to operations for review.

**Duplicate prevention and recovery**

Operations can link the notification to a matching manual deposit. A confirmed posting failure can be retried independently, preserving the original notification and its reconciliation history.

![The wallet records the notification and checks the sender. Operations can reconcile an exception against an existing credit or approve a new posting. Only confirmed posting failures qualify for retry.](charts/deposits.svg)

*.NET · REST APIs · OAuth 2.0 · Mutual TLS*

### xCube Connect — Exchange-level authorisation for partner APIs

Extending xCube Connect from iVestor to StockGro introduced a channel-specific access requirement. An investor with accounts on several exchanges may have permission to trade on only some of them through a particular partner.

**Account scope resolution**

Connect matches the investor’s linked accounts against the exchanges authorised for the partner. The order service receives only eligible account identifiers. If the intersection is empty, Connect skips the downstream query.

**Consistent access across the order lifecycle**

Order submissions, open orders and execution history all apply the same policy. StockGro clients can trade on eligible UAE exchanges without gaining access to unrelated accounts.

![Partner exchange permissions and linked investor accounts determine the eligible account set. An empty set bypasses the order service. Otherwise only eligible accounts enter the query.](charts/connect.svg)

*ASP.NET Core · OpenAPI · OAuth 2.0 · SQL Server*

### Investment performance — Portfolio valuation and time-weighted returns

An incoming securities transfer increases portfolio value without generating investment income. The return calculation must also handle the first valuation, when no prior closing balance exists.

**Cash flow classification and valuation**

The scheduled job uses transfer direction from Oracle to classify incoming and outgoing securities. Opening balance rules establish the valuation baseline. The job verifies daily earnings before linking daily returns into a monthly time-weighted return (TWR).

**Reporting continuity**

Monthly reports separate investment performance from external flows. The profit and loss (P&L) job can recover a missed run the following day, preserving coverage for the reporting period.

![The job establishes an opening valuation, classifies cash flows and securities transfers, verifies daily earnings and links daily returns for the monthly report.](charts/returns.svg)

*Oracle · Dapper · .NET background services · Excel*

### ADX and DFM — Multi-exchange IPO integration

Adding the Abu Dhabi Securities Exchange (ADX) to the existing Dubai Financial Market (DFM) integration required different message formats and status mappings for the same subscription lifecycle.

**Shared workflow and exchange adapters**

The common workflow validates investor numbers, checks eligibility and reserves subscription funds. Each adapter translates the subscription request into the exchange format and maps its response back to the shared workflow.

**Allocation and settlement**

Both exchanges reuse the same allocation, refund and investor notification logic. Changes to one exchange’s message format stay within its adapter.

![Shared eligibility and funding checks precede the ADX or DFM adapter. Each adapter maps exchange responses to a common allocation, refund and notification workflow.](charts/ipo.svg)

*.NET · RabbitMQ · Redis · SQL Server*

### Real-time AML monitoring — Batch processing and selective retries

Customer screening and transaction monitoring depend on records from separate workflows. Compliance staff need to review deposits, orders and withdrawals in the context of the same customer profile.

**Customer and transaction correlation**

Three scheduled jobs supply onboarding data, cash movements and trading orders to the anti-money laundering (AML) integration. The monitoring service links the records to the customer for screening and real-time transaction review.

**Partial batch recovery**

Batch submission reduces API calls. The integration retries confirmed failures without resubmitting accepted records. It preserves unresolved outcomes for review, so a partial failure does not trigger a full batch replay.

![Customer and transaction records enter the monitoring integration in batches. Accepted records stay complete, confirmed failures qualify for retry and uncertain outcomes require review.](charts/aml.svg)

*.NET 10 · REST APIs · Entity Framework Core · Dapper*

### Mobility services — Real-time trip tracking with SignalR

Vehicle position and booking status change independently during an active trip. A rider needs both updates on the same screen while the driver approaches and the trip progresses.

**Persistent event delivery**

The booking service delivers driver coordinates and trip status events over a shared SignalR connection. The rider application routes location events to the map and status changes to the booking view.

**Independent client updates**

The map can reflect a new position while the booking status remains unchanged. A status transition updates the trip details without forcing a page reload or interrupting location tracking.

![Driver location and trip status events travel over one persistent SignalR connection. The rider application updates the map and booking view independently.](charts/rides.svg)

*ASP.NET MVC · SignalR · SQL Server · jQuery*

## AI-assisted engineering

**Design and implementation** — I use OpenAI Codex and Claude daily to explore designs, write code and test edge cases. For xCube Stream, I designed the architecture and used AI agents to generate the implementation. I reviewed the code myself and checked the results against live market data.

**Market data validation** — Automated tests missed errors in how the app ranked market movers. Comparing the original feed with WebSocket messages and the displayed rankings revealed where the selection and scaling rules needed correction.

**AI tool design** — I defined separate MCP tools for request tracing and incident analysis. Trace queries reconstruct individual requests. Aggregate queries use the full reporting window and expose gaps in correlation data so engineers can assess the reliability of the estimate. [View the MCP case study](https://vasimsunni.github.io/cv/#mcp)

**Financial reporting** — ChatGPT provides a second check on monthly TWR reports before manual verification.

## Technical skills

- **Software Architecture** — Solution Architecture, Distributed Systems, Microservices, Domain-Driven Design (DDD), Clean Architecture, CQRS, Design Patterns
- **Technical Leadership** — Architecture Reviews, Engineering Standards, Team Leadership, Mentoring, Technical Interviews, Partner Coordination, Release Planning
- **AI-Assisted Engineering** — OpenAI Codex, Claude, ChatGPT, AI Coding Agents, Prompt Engineering, Implementation Planning, Test Generation, Code Review
- **AI Integration & Validation** — Model Context Protocol (MCP), AI Tool Integration, Log Redaction, AI-Assisted Diagnostics, Business Rule Validation
- **Integration Architecture** — API Contracts, OpenAPI, API Versioning, Backward Compatibility, API Gateways, WebSockets, Event-Driven Architecture
- **Resilience & Data Consistency** — Idempotency, Reconciliation, Retry Policies, Distributed Caching, Rate Limiting, Fault Recovery, Batch Processing
- **Domain Expertise** — Enterprise Applications, Education Technology, Real-Time Mobility, FinTech, Capital Markets, Payments, AML, KYC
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
