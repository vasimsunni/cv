# Vasim Sunni

**Software Architect | Technical Lead | .NET & Distributed Systems | AI-Assisted Engineering**

Dubai, United Arab Emirates · [Email](mailto:sunni.vasim@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vasim-sunni/) · [GitHub](https://github.com/vasimsunni)

[**View the interactive CV**](https://vasimsunni.github.io/cv/) · [**Read the PDF**](Vasim-Sunni-CV.pdf) · [Selected architecture projects](#selected-architecture-projects)

## Professional summary

14 years in software engineering across government, mobility, education, enterprise applications and financial services. Work spans .NET architecture, distributed systems, API integration and technical leadership of 13 developers across in-house and offshore teams.

## Professional experience

### xCube — Senior Software Engineer

Dubai, UAE · 2025 – Present

- Responsible for backend architecture and delivery of assigned trading and banking services, from database design and API contracts through testing and production release with the infrastructure team.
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
- Angular dashboards, forms and reusable .NET components supported government and enterprise workflows. Legacy application performance improved by up to 25%.

### Twin Infosys Solutions — Full-Stack .NET Developer

India · 5 Years

- Full-stack development of enterprise applications using ASP.NET MVC, Web API, Angular and SQL Server.
- Content management systems and administrative portals used jQuery, Bootstrap, HTML and CSS. Maintenance and feature delivery spanned the web, API and database layers.

## Selected architecture projects

### Event and delegation management

Government event teams need to manage events and visiting delegations together. A change to an event form should leave the access rules for delegation records intact.

**Where access rules live**

An Angular portal sends requests to a .NET Web API. The API validates the sign-in token before processing a request. Clean Architecture keeps the event and delegation rules separate from both the screens and the Oracle database.

**What this changes for staff**

Coordinators manage both activities in one portal. The same access checks apply when staff move between event details and delegation records, and developers can update forms without duplicating those checks.

![The web API checks the sign-in token before event and delegation requests reach application rules and Oracle.](charts/events.svg)

*.NET Core · Angular · Web API · JWT · Oracle*

### Live ride booking and tracking

A booking confirmation tells passengers that a driver is on the way. It cannot tell them where the vehicle is now or whether the trip status has changed.

**How the booking stays current**

SignalR keeps a connection open between the booking service and the rider’s screen. Location updates move the vehicle on the map, while trip status updates change the booking information. Both travel over the same connection.

**What the passenger sees**

The map and the booking status update as the trip progresses. Riders can follow the driver’s approach and see a status change without refreshing the page or checking a separate screen.

![Position and trip status updates reach the rider through the same SignalR channel, keeping the map and booking status current.](charts/rides.svg)

*ASP.NET MVC · SignalR · SQL Server · jQuery*

### EdAid student and partner portals

Students and education partners need up-to-date account information. Checking a balance is a short request, while recurring payments and provider checks can take longer and sometimes need another attempt.

**How the portals share services**

Both Vue.js portals use the same .NET APIs. CQRS separates account queries from payment commands. RabbitMQ delivers background tasks to workers, and Azure WebJobs handles recurring work independently of the browser session.

**Impact on students and staff**

Students can check an account without waiting for recurring work to finish. Automation reduced manual processing by 30% on a platform serving more than 12,000 students and processing over a million transactions a year.

![Shared APIs separate account queries from payment commands. Background work moves through RabbitMQ to workers so account reads can proceed independently.](charts/portals.svg)

*.NET Core · Vue.js · CQRS · RabbitMQ · Azure WebJobs*

### Content, HR and recruitment portal

Job seekers need a public view of open positions. Government staff need tools for publishing content, maintaining employee records and keeping vacancy listings current.

**Two audiences, one portal**

The ASP.NET MVC application combines a content management system, HR administration and a public job board. Staff maintain content and personnel records through administrative screens. Visitors browse published information and vacancies.

**Impact on service delivery**

The portal brings three services together while keeping staff tasks separate from the public experience. Applicants can find vacancies alongside other government information, and staff have a dedicated place to keep listings up to date.

![Public users browse content and jobs. Staff manage published content and HR records through administrative tools.](charts/services.svg)

*ASP.NET MVC · SQL Server · jQuery · Bootstrap*

### xCube Stream

The xCube mobile app depended directly on a third-party provider for live prices, order books and top movers. A newly opened screen also needed a price to display, even when the market was quiet.

**How Stream keeps prices current**

Each gateway instance shares one feed subscription among investors following the same instrument. Stream sends the latest available snapshot as soon as an investor subscribes, then delivers live updates over WebSockets. After a feed interruption, Stream restores the subscriptions.

**Impact across the mobile app**

Stream now supplies all live market data in the app. Investors see the last available price without waiting for another trade. The market data API also uses bond prices retained in Redis when its primary quote is missing.

![The gateway reuses an active upstream subscription on the same instance. Otherwise it subscribes to the feed. Both paths deliver an available snapshot and subsequent updates.](charts/stream.svg)

*.NET 8 · WebSockets · YARP · Redis · Elasticsearch*

### Emirates NBD Instant Deposit

A transfer could reach a trading account through the manual deposit process before the bank notification arrived. Processing the notification as a new deposit could credit the same transfer twice.

**How the wallet recognises a transfer**

The wallet identifies the investor from the virtual account and checks the sender, allowing for abbreviations in the account name. Eligible transfers proceed automatically. When a transfer needs review, operations staff can see the account history and link the notification to an existing credit.

**Impact on funding and reconciliation**

Investors gained an instant funding option alongside manual deposits. Operations staff can resolve a late notification without posting a second credit. A confirmed posting failure can be retried without replaying the whole transfer.

![Review exceptions and link an existing deposit if applicable. Eligible deposits go to brokerage posting. Confirm the posting outcome before retrying a failure.](charts/deposits.svg)

*.NET · REST APIs · OAuth 2.0 · Mutual TLS*

### xCube Connect

The original integration supported iVestor. Adding StockGro meant the same investor could have access to different UAE exchanges depending on which partner app they used.

**How Connect decides what a partner can access**

Before querying orders, Connect checks the partner’s exchange permissions against the investor’s linked accounts. The order service receives only eligible accounts. When none qualify, Connect skips the query entirely.

**Impact on partner trading**

StockGro customers can trade on UAE exchanges through xCube. The same permissions govern order actions, open orders and execution history, so customers see a consistent account view throughout a trade.

![The partner channel and linked investor determine which accounts can access each exchange. Empty scope stops the query. Eligible accounts constrain the downstream request.](charts/connect.svg)

*ASP.NET Core · OpenAPI · OAuth 2.0 · SQL Server*

### ADX and DFM IPO subscriptions

xCube already supported initial public offerings on the Dubai Financial Market (DFM). The Abu Dhabi Securities Exchange (ADX) used different request formats and status messages for many of the same investor actions.

**How one workflow serves two exchanges**

The shared workflow checks the investor number and eligibility, then blocks the subscription funds. Each exchange integration translates its own requests and responses. Allocation results return to the shared workflow for refunds and investor notifications.

**Impact on exchange coverage**

IPO coverage expanded from one exchange to two. Investors follow the same subscription steps on both, while changes to an exchange’s message format stay within its integration.

![Shared investor checks lead to exchange-specific processing. Both exchanges return status and allocation data to the common workflow.](charts/ipo.svg)

*.NET · RabbitMQ · Redis · SQL Server*

### Investment performance and reporting

A portfolio can grow even when prices stay flat. If an investor transfers shares into an account, the increase in value can look like an investment gain. A new account also has no previous closing balance for comparison.

**How the calculation separates transfers from returns**

The time-weighted return (TWR) calculation uses transfer direction from Oracle to distinguish incoming and outgoing shares. Separate opening-day rules handle the first valuation. The scheduled job verifies earnings each day before linking returns across the month.

**Impact on reporting**

Monthly reports distinguish investment performance from changes in holdings due to transfers. The profit and loss (P&L) job can recover a missed run the following day, keeping the reporting period complete.

![Classify external cash and share movements separately from changes in the value of investments. Verify daily earnings before reporting period returns.](charts/returns.svg)

*Oracle · Dapper · .NET background services · Excel*

### Real-time AML monitoring

Customer onboarding, deposits, trading orders and withdrawals take place in different parts of xCube. A deposit alone tells the compliance team little about what the customer did before or after it.

**How customer and transaction data connect**

The new anti-money laundering (AML) integration links customer screening at onboarding with real-time transaction monitoring. Three scheduled jobs supply customer profiles, cash movements and orders. The monitoring system connects these records to the same customer.

**What compliance teams can see**

Compliance staff can follow activity across four workflows, from onboarding to a deposit, a trade and a withdrawal. Batch submissions reduce API calls. When a record fails, the service can retry it without resending records already accepted.

![Onboarding supplies the customer profile. Deposits, orders and withdrawals provide transaction activity. The xCube integration links this activity to the customer for screening and real-time monitoring.](charts/aml.svg)

*.NET 10 · REST APIs · Entity Framework Core · Dapper*

## AI-assisted engineering

**Design and implementation** — OpenAI Codex and Claude support daily design exploration, coding and test generation. For xCube Stream, AI agents generated the implementation. The engineering role covered all architectural decisions, personal review of generated code and verification against the live feed.

**Market data validation** — Automated tests missed errors in how the app ranked market movers. Comparing the original feed with WebSocket messages and the displayed rankings revealed where the selection and scaling rules needed correction.

**Reporting and diagnostics** — ChatGPT provides a second check on monthly TWR reports before manual verification. For diagnostics, Model Context Protocol (MCP) tools apply data masking and query controls to Elasticsearch logs. Counting distinct requests prevents repeated log entries from inflating the number of affected requests.

## Technical skills

- **Software Architecture** — Solution Architecture, Distributed Systems, Microservices, Domain-Driven Design (DDD), Clean Architecture, CQRS, Design Patterns
- **Technical Leadership** — Architecture Reviews, Engineering Standards, Team Leadership, Mentoring, Technical Interviews, Partner Coordination, Release Planning
- **AI-Assisted Engineering** — OpenAI Codex, Claude, ChatGPT, AI Coding Agents, Prompt Engineering, Implementation Planning, Test Generation, Code Review
- **AI Integration & Validation** — Model Context Protocol (MCP), AI-Assisted Diagnostics, Log Redaction, Cross-Checking Generated Code, Business Rule Validation
- **Integration Architecture** — API Contracts, OpenAPI, API Versioning, Backward Compatibility, API Gateways, WebSockets, Event-Driven Architecture
- **Resilience & Data Consistency** — Idempotency, Reconciliation, Retry Policies, Distributed Caching, Rate Limiting, Fault Recovery, Batch Processing
- **Domain Expertise** — Government Services, CMS, HR, Mobility, Education, FinTech, Capital Markets, Payments, AML, KYC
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
