# MADAR System Architecture & Detailed Map

## مخطط المعمارية (Architecture Diagram)
```mermaid
graph TD
    User([المستخدم النهائي]) -->|HTTP / HTTPS| WebApp(Frontend: Next.js 15 App)
    
    subgraph "MADAR Monorepo"
        WebApp -->|REST API / GraphQL| ApiApp(Backend: NestJS API)
        WebApp -->|REST API| AiApp(AI Backend: FastAPI)
        
        ApiApp -.-> Database[(PostgreSQL / MongoDB)]
        AiApp -.-> MLModels[(Machine Learning Models)]
        
        subgraph "Shared Packages"
            UI(ui-components)
            Types(shared-types)
            Config(eslint/typescript config)
        end
        
        WebApp -.-> UI
        WebApp -.-> Types
        ApiApp -.-> Types
        AiApp -.-> Types
    end
```

## خريطة الملفات والمجلدات الشاملة (Full Project Structure)
لقد تم إنشاء جميع المجلدات والملفات المذكورة في هيكليتك حرفياً على القرص المحلي. إليك الهيكلية مع التعليقات التوضيحية حول مواقع التطبيقات:

```text
MADAR/
├── README.md
├── LICENSE
├── .gitignore
├── .editorconfig
├── .gitattributes
├── .env.example
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
│
├── apps/                                 <-- 🚀 (نقطة الدخول لجميع التطبيقات)
│   │
│   ├── web/                              <-- 🖥️ الفرونت إند (Frontend - Next.js 15)
│   │   ├── app/                          # مسارات واجهة المستخدم (Pages & Routes)
│   │   ├── components/                   # مكونات واجهة المستخدم
│   │   ├── features/                     # تقسيم الواجهة حسب الميزات
│   │   │   ├── auth/
│   │   │   ├── student/
│   │   │   ├── company/
│   │   │   ├── university/
│   │   │   ├── coordinator/
│   │   │   ├── jobs/
│   │   │   ├── applications/
│   │   │   ├── analytics/
│   │   │   ├── notifications/
│   │   │   ├── reports/
│   │   │   └── admin/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── providers/
│   │   ├── services/
│   │   ├── lib/
│   │   ├── store/
│   │   ├── middleware/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── constants/
│   │   ├── locales/
│   │   ├── styles/
│   │   ├── public/
│   │   └── tests/
│   │
│   ├── api/                              <-- ⚙️ الباك إند الأساسي (Backend - NestJS)
│   │   ├── src/                          # كود واجهة برمجة التطبيقات (API Core)
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   │
│   │   │   ├── common/                   # المكونات المشتركة للباك إند
│   │   │   │   ├── decorators/
│   │   │   │   ├── dto/
│   │   │   │   ├── exceptions/
│   │   │   │   ├── filters/
│   │   │   │   ├── guards/
│   │   │   │   ├── interceptors/
│   │   │   │   ├── middleware/
│   │   │   │   ├── pipes/
│   │   │   │   ├── serializers/
│   │   │   │   ├── validators/
│   │   │   │   └── utils/
│   │   │   │
│   │   │   ├── config/
│   │   │   ├── database/
│   │   │   ├── modules/                  # وحدات الباك إند المنفصلة
│   │   │   │
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── students/
│   │   │   ├── companies/
│   │   │   ├── universities/
│   │   │   ├── colleges/
│   │   │   ├── departments/
│   │   │   ├── study-plans/
│   │   │   ├── courses/
│   │   │   ├── skills/
│   │   │   ├── jobs/
│   │   │   ├── applications/
│   │   │   ├── recommendations/
│   │   │   ├── matching/
│   │   │   ├── notifications/
│   │   │   ├── analytics/
│   │   │   ├── reports/
│   │   │   ├── audit/
│   │   │   ├── settings/
│   │   │   ├── uploads/
│   │   │   └── ai/
│   │   │
│   │   ├── test/
│   │   └── docs/
│   │
│   └── ai/                               <-- 🤖 باك إند الذكاء الاصطناعي (Backend - FastAPI)
│       ├── api/                          # مسارات الذكاء الاصطناعي
│       ├── config/
│       ├── models/
│       ├── services/
│       ├── workers/
│       ├── pipelines/
│       ├── cv_parser/
│       ├── job_analysis/
│       ├── skill_extraction/
│       ├── embeddings/
│       ├── vector_search/
│       ├── matching/
│       ├── recommendations/
│       ├── curriculum/
│       ├── market_analysis/
│       ├── learning_paths/
│       ├── tests/
│       └── requirements.txt
│
├── packages/                             <-- 📦 الحزم المشتركة بين التطبيقات
│   ├── ui/
│   ├── shared/
│   ├── api-client/
│   ├── config/
│   ├── constants/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── validators/
│   └── eslint-config/
│
├── infrastructure/                       <-- 🛠️ البنية التحتية للخوادم والتشغيل
│   ├── docker/
│   ├── mongodb/
│   ├── redis/
│   ├── postgres/
│   ├── bullmq/
│   ├── nginx/
│   ├── monitoring/
│   ├── backups/
│   └── scripts/
│
├── docs/                                 <-- 📚 التوثيقات الشاملة للنظام
│   ├── 01_SRS/
│   ├── 02_Database/
│   ├── 03_Architecture/
│   ├── 04_API/
│   ├── 05_AI/
│   ├── 06_UI/
│   ├── 07_Deployment/
│   ├── 08_Testing/
│   ├── 09_Diagrams/
│   ├── 10_Reports/
│   └── ADR/
│
├── project_management/                   <-- 📋 إدارة مسار المشروع وحالاته
│   ├── AI_CONTEXT.md
│   ├── AI_DEVELOPMENT_PROTOCOL.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── EXECUTION_ROADMAP.md
│   ├── MODULE_DEPENDENCIES.md
│   ├── PROJECT_STATUS.md
│   ├── CURRENT_TASK.md
│   ├── TASKS.md
│   ├── COMPLETED_TASKS.md
│   ├── FAILED_TASKS.md
│   ├── CHANGELOG.md
│   ├── TODO.md
│   ├── KNOWN_ISSUES.md
│   ├── DECISIONS.md
│   ├── RISKS.md
│   ├── SPRINTS.md
│   └── RELEASE_NOTES.md
│
├── modules/                              <-- 🧩 توثيقات الأقسام المختلفة للنظام
│   ├── authentication/
│   │   ├── README.md
│   │   ├── REQUIREMENTS.md
│   │   ├── TASKS.md
│   │   ├── API.md
│   │   ├── DATABASE.md
│   │   ├── UI.md
│   │   ├── TESTING.md
│   │   ├── CHANGELOG.md
│   │   └── PROGRESS.md
│   │
│   ├── students/
│   ├── companies/
│   ├── universities/
│   ├── coordinators/
│   ├── academic/
│   ├── jobs/
│   ├── applications/
│   ├── matching/
│   ├── recommendations/
│   ├── analytics/
│   ├── notifications/
│   ├── reports/
│   ├── administration/
│   └── ai/
│
├── testing/                              <-- 🧪 أدوات وبيئات الفحص (Tests)
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── performance/
│   ├── security/
│   ├── accessibility/
│   └── fixtures/
│
├── scripts/                              <-- ⚙️ سكربتات مساعدة للبناء والنشر
│   ├── setup/
│   ├── build/
│   ├── deploy/
│   ├── backup/
│   └── maintenance/
│
├── assets/                               <-- 🖼️ الموارد الخارجية والصور
│   ├── icons/
│   ├── logos/
│   ├── fonts/
│   ├── images/
│   └── mock-data/
│
├── .github/                              <-- 🐙 إعدادات Github و CI/CD
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
└── .ai/                                  <-- 🧠 موجهات وقواعد الذكاء الاصطناعي (AI Prompting & Rules)
    ├── prompts/
    │   ├── system_prompt.md
    │   ├── frontend_prompt.md
    │   ├── backend_prompt.md
    │   ├── ai_prompt.md
    │   └── testing_prompt.md
    │
    ├── rules/
    │   ├── coding_rules.md
    │   ├── ui_rules.md
    │   ├── backend_rules.md
    │   ├── frontend_rules.md
    │   ├── database_rules.md
    │   └── ai_rules.md
    │
    ├── templates/
    │   ├── task_template.md
    │   ├── module_template.md
    │   ├── changelog_template.md
    │   └── handover_template.md
    │
    ├── context/
    │   ├── project_summary.md
    │   ├── architecture_summary.md
    │   ├── module_index.md
    │   └── current_context.md
    │
    └── handover/
        ├── latest_handover.md
        ├── completed_sessions.md
        └── pending_sessions.md
```
