/** /trust-and-security — Trust Center content (from the live site). `icon` = a Lucide icon name, see page.tsx. */

export const data = {
    "trustCenter": {
        "title": "Trust Center",
        "subtitle": "Security, privacy, and transparency are built into every layer of Kyra AI CRM. Learn how we protect your business, your guests, and your data.",
        "lastUpdated": "2026-07-04",
        "sections": [
            {
                "id": "security",
                "title": "Security",
                "icon": "ShieldCheck",
                "description": "Enterprise-grade security practices designed to protect customer and guest data.",
                "hero": {
                    "title": "Enterprise Security",
                    "subtitle": "Kyra AI CRM is built using modern security best practices to safeguard customer data and ensure platform reliability."
                },
                "items": [
                    {
                        "title": "Encryption",
                        "content": "All customer data is encrypted during transmission using TLS and encrypted at rest using industry-standard encryption."
                    },
                    {
                        "title": "Access Control",
                        "content": "Role-Based Access Control (RBAC) ensures users can only access information permitted by their assigned roles."
                    },
                    {
                        "title": "Authentication",
                        "content": "Secure authentication with password hashing, session protection, and optional multi-factor authentication."
                    },
                    {
                        "title": "Infrastructure Protection",
                        "content": "Firewalls, private networks, Web Application Firewall (WAF), DDoS protection, and continuous monitoring help protect our infrastructure."
                    },
                    {
                        "title": "Audit Logs",
                        "content": "Critical administrative and security events are recorded to support auditing and incident investigation."
                    },
                    {
                        "title": "Backup & Recovery",
                        "content": "Encrypted backups are created regularly to support disaster recovery and business continuity."
                    }
                ]
            },
            {
                "id": "privacy",
                "title": "Privacy",
                "icon": "Lock",
                "description": "We respect your privacy and give you control over your data.",
                "hero": {
                    "title": "Your Data, Your Control",
                    "subtitle": "Customers retain ownership of their data. Kyra processes data only to provide the requested services."
                },
                "items": [
                    {
                        "title": "Data Ownership",
                        "content": "Customers retain ownership of all business and guest data stored in Kyra AI CRM."
                    },
                    {
                        "title": "Data Collection",
                        "content": "We collect only the information necessary to operate and improve the platform."
                    },
                    {
                        "title": "Data Retention",
                        "content": "Customer data is retained according to our documented retention policies and applicable legal requirements."
                    },
                    {
                        "title": "Data Export",
                        "content": "Customers can export their data using supported export tools."
                    },
                    {
                        "title": "Data Deletion",
                        "content": "Customers may request deletion of their data in accordance with applicable laws and contractual obligations."
                    }
                ]
            },
            {
                "id": "ai-data-handling",
                "title": "AI & Data Handling",
                "icon": "Bot",
                "description": "Responsible AI designed with privacy and transparency in mind.",
                "hero": {
                    "title": "AI You Can Trust",
                    "subtitle": "AI features are designed to enhance productivity while respecting customer privacy."
                },
                "items": [
                    {
                        "title": "AI Usage",
                        "content": "AI is used to automate workflows, generate content, and improve guest engagement."
                    },
                    {
                        "title": "Customer Data",
                        "content": "Customer data is processed only to provide requested AI functionality."
                    },
                    {
                        "title": "AI Model Training",
                        "content": "Customer conversations and business data are not used to train public AI models."
                    },
                    {
                        "title": "Data Minimization",
                        "content": "We aim to share only the minimum amount of information necessary for AI processing."
                    }
                ]
            },
            {
                "id": "compliance",
                "title": "Compliance",
                "icon": "BadgeCheck",
                "description": "Security and privacy practices aligned with modern compliance expectations.",
                "hero": {
                    "title": "Compliance Journey",
                    "subtitle": "Kyra AI CRM is designed with privacy and security principles that support global data protection requirements."
                },
                "items": [
                    {
                        "title": "India DPDP",
                        "content": "We design our platform with the principles of India's Digital Personal Data Protection Act (DPDP) in mind."
                    },
                    {
                        "title": "GDPR Readiness",
                        "content": "We support customers in meeting GDPR obligations where applicable."
                    },
                    {
                        "title": "ISO 27001 Roadmap",
                        "content": "We continue to improve our security management practices as part of our long-term roadmap."
                    },
                    {
                        "title": "SOC 2 Roadmap",
                        "content": "As our enterprise offerings grow, we plan to pursue independent security attestations."
                    }
                ]
            },
            {
                "id": "infrastructure",
                "title": "Infrastructure",
                "icon": "Server",
                "description": "Reliable cloud infrastructure designed for availability and resilience.",
                "hero": {
                    "title": "Built for Reliability",
                    "subtitle": "Our infrastructure is designed to support secure, scalable, and highly available services."
                },
                "items": [
                    {
                        "title": "Cloud Infrastructure",
                        "content": "Hosted on secure cloud infrastructure with network isolation and redundancy."
                    },
                    {
                        "title": "Availability",
                        "content": "Infrastructure is monitored continuously to maintain platform availability."
                    },
                    {
                        "title": "Backups",
                        "content": "Regular encrypted backups support disaster recovery."
                    },
                    {
                        "title": "Monitoring",
                        "content": "Platform health, security events, and infrastructure performance are continuously monitored."
                    }
                ]
            },
            {
                "id": "dpa",
                "title": "Data Processing Agreement",
                "icon": "FileText",
                "description": "Information about our Data Processing Agreement for business customers.",
                "hero": {
                    "title": "Data Processing Agreement",
                    "subtitle": "Our DPA outlines responsibilities related to customer data processing and privacy."
                },
                "items": [
                    {
                        "title": "Customer Ownership",
                        "content": "Customers remain the data owners. Kyra processes data only on their behalf."
                    },
                    {
                        "title": "Security Commitments",
                        "content": "We implement technical and organizational measures to protect customer data."
                    },
                    {
                        "title": "Deletion",
                        "content": "Customer data can be deleted according to contractual and legal obligations."
                    }
                ]
            },
            {
                "id": "subprocessors",
                "title": "Subprocessors",
                "icon": "Database",
                "description": "Trusted service providers that help us deliver our platform.",
                "hero": {
                    "title": "Trusted Partners",
                    "subtitle": "We work with carefully selected providers to operate our services securely."
                },
                "table": [
                    {
                        "service": "Amazon Web Services",
                        "purpose": "Cloud infrastructure and storage"
                    },
                    {
                        "service": "Cloudflare",
                        "purpose": "CDN, WAF, and DDoS protection"
                    },
                    {
                        "service": "Meta",
                        "purpose": "WhatsApp Business Platform"
                    },
                    {
                        "service": "OpenAI / Anthropic (if applicable)",
                        "purpose": "AI processing services"
                    },
                    {
                        "service": "Stripe / Razorpay",
                        "purpose": "Payment processing"
                    },
                    {
                        "service": "Email Provider",
                        "purpose": "Transactional email delivery"
                    }
                ]
            },
            {
                "id": "security-faq",
                "title": "Security FAQ",
                "icon": "HelpCircle",
                "description": "Answers to common security and privacy questions.",
                "faq": [
                    {
                        "question": "Who owns my data?",
                        "answer": "You retain ownership of all data stored in Kyra AI CRM."
                    },
                    {
                        "question": "Does Kyra use my data to train AI?",
                        "answer": "No. Customer data is not used to train public AI models."
                    },
                    {
                        "question": "Can I export my data?",
                        "answer": "Yes. Customers can export their data using available export tools."
                    },
                    {
                        "question": "Can Kyra employees access my data?",
                        "answer": "Access is restricted and granted only when necessary for authorized support purposes."
                    },
                    {
                        "question": "How is my data protected?",
                        "answer": "Data is protected using encryption, access controls, secure infrastructure, and continuous monitoring."
                    }
                ]
            },
            {
                "id": "report-security",
                "title": "Report a Security Issue",
                "icon": "Bug",
                "description": "Help us keep Kyra AI CRM secure by reporting security vulnerabilities responsibly.",
                "hero": {
                    "title": "Responsible Disclosure",
                    "subtitle": "If you discover a security vulnerability, please report it to our security team."
                },
                "content": {
                    "email": "support@kyraitsolutions.com",
                    "responseTime": "Initial response within 72 hours.",
                    "note": "Please do not publicly disclose vulnerabilities until they have been investigated and resolved."
                }
            },
            {
                "id": "status",
                "title": "Status Page",
                "icon": "Activity",
                "description": "Monitor the operational status of Kyra AI CRM services.",
                "hero": {
                    "title": "Platform Status",
                    "subtitle": "Stay informed about platform availability and maintenance."
                },
                "services": [
                    {
                        "name": "API",
                        "status": "Operational"
                    },
                    {
                        "name": "Authentication",
                        "status": "Operational"
                    },
                    {
                        "name": "WhatsApp Messaging",
                        "status": "Operational"
                    },
                    {
                        "name": "AI Services",
                        "status": "Operational"
                    }
                ]
            }
        ]
    }
}