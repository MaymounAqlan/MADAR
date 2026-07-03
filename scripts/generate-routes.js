const fs = require('fs');
const path = require('path');

const routes = [
  { path: 'app/page.tsx', comp: 'LandingPage', from: '@/pages_old/LandingPage' },
  { path: 'app/(auth)/login/page.tsx', comp: 'LoginPage', from: '@/pages_old/LoginPage' },
  { path: 'app/(auth)/register/page.tsx', comp: 'RegisterPage', from: '@/pages_old/auth/RegisterPage' },
  { path: 'app/(auth)/register/student/page.tsx', comp: 'RegisterStudentPage', from: '@/pages_old/auth/RegisterStudentPage' },
  { path: 'app/(auth)/register/company/page.tsx', comp: 'RegisterCompanyPage', from: '@/pages_old/auth/RegisterCompanyPage' },
  { path: 'app/(auth)/register/university/page.tsx', comp: 'RegisterUniversityPage', from: '@/pages_old/auth/RegisterUniversityPage' },
  { path: 'app/(auth)/forgot-password/page.tsx', comp: 'ForgotPasswordPage', from: '@/pages_old/auth/ForgotPasswordPage' },

  { path: 'app/(student)/dashboard/page.tsx', comp: 'StudentDashboard', from: '@/components/StudentDashboard' },
  { path: 'app/(student)/profile/page.tsx', comp: 'ProfilePage', from: '@/pages_old/student/ProfilePage' },
  { path: 'app/(student)/cv/page.tsx', comp: 'CVPage', from: '@/pages_old/student/CVPage' },
  { path: 'app/(student)/opportunities/page.tsx', comp: 'JobSearchPage', from: '@/pages_old/student/JobSearchPage' },
  { path: 'app/(student)/insights/page.tsx', comp: 'InsightsPage', from: '@/pages_old/student/InsightsPage' },
  { path: 'app/(student)/settings/page.tsx', comp: 'SettingsPage', from: '@/pages_old/student/SettingsPage' },

  { path: 'app/(company)/dashboard/page.tsx', comp: 'CompanyDashboard', from: '@/components/CompanyDashboard' },
  { path: 'app/(company)/jobs/page.tsx', comp: 'JobPostingsScreen', from: '@/components/JobPostingsScreen' },
  { path: 'app/(company)/jobs/create/page.tsx', comp: 'CreateJobPage', from: '@/pages_old/company/CreateJobPage' },
  { path: 'app/(company)/candidates/page.tsx', comp: 'CandidateSearchPage', from: '@/pages_old/company/CandidateSearchPage' },
  { path: 'app/(company)/applications/page.tsx', comp: 'ApplicationsReviewPage', from: '@/pages_old/company/ApplicationsReviewPage' },
  { path: 'app/(company)/analytics/page.tsx', comp: 'AnalyticsPage', from: '@/pages_old/company/AnalyticsPage' },
  { path: 'app/(company)/settings/page.tsx', comp: 'SettingsPage', from: '@/pages_old/company/SettingsPage' },

  { path: 'app/(university)/dashboard/page.tsx', comp: 'UniversityDashboard', from: '@/components/UniversityDashboard' },
  { path: 'app/(university)/structure/page.tsx', comp: 'StructurePage', from: '@/pages_old/university/StructurePage' },
  { path: 'app/(university)/curriculum/page.tsx', comp: 'CurriculumPage', from: '@/pages_old/university/CurriculumPage' },
  { path: 'app/(university)/students/page.tsx', comp: 'StudentsPage', from: '@/pages_old/university/StudentsPage' },
  { path: 'app/(university)/reports/page.tsx', comp: 'ReportsPage', from: '@/pages_old/university/ReportsPage' },
  { path: 'app/(university)/settings/page.tsx', comp: 'SettingsPage', from: '@/pages_old/university/SettingsPage' },

  { path: 'app/(admin)/dashboard/page.tsx', comp: 'AdminDashboard', from: '@/pages_old/admin/AdminDashboard' },
  { path: 'app/(admin)/users/page.tsx', comp: 'UsersPage', from: '@/pages_old/admin/UsersPage' },
  { path: 'app/(admin)/monitoring/page.tsx', comp: 'MonitoringPage', from: '@/pages_old/admin/MonitoringPage' },
  { path: 'app/(admin)/ai-management/page.tsx', comp: 'AIManagementPage', from: '@/pages_old/admin/AIManagementPage' },
  { path: 'app/(admin)/settings/page.tsx', comp: 'AdminSettingsPage', from: '@/pages_old/admin/AdminSettingsPage' },

  { path: 'app/about/page.tsx', comp: 'AboutPage', from: '@/pages_old/public/AboutPage' },
  { path: 'app/contact/page.tsx', comp: 'ContactPage', from: '@/pages_old/public/ContactPage' },
  { path: 'app/faq/page.tsx', comp: 'FAQPage', from: '@/pages_old/public/FAQPage' },
];

const layouts = [
  { path: 'app/(student)/layout.tsx', comp: 'DashboardLayout', from: '@/layouts/DashboardLayout', props: 'userType="student"' },
  { path: 'app/(company)/layout.tsx', comp: 'DashboardLayout', from: '@/layouts/DashboardLayout', props: 'userType="company"' },
  { path: 'app/(university)/layout.tsx', comp: 'DashboardLayout', from: '@/layouts/DashboardLayout', props: 'userType="university"' },
  { path: 'app/(admin)/layout.tsx', comp: 'AdminLayout', from: '@/layouts/AdminLayout', props: '' }
];

const basePath = path.join(__dirname, '../apps/web/src');

routes.forEach(route => {
  const fullPath = path.join(basePath, route.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, `import ${route.comp} from '${route.from}';\n\nexport default function Page() {\n  return <${route.comp} />;\n}\n`);
});

layouts.forEach(layout => {
  const fullPath = path.join(basePath, layout.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, `import ${layout.comp} from '${layout.from}';\n\nexport default function Layout({ children }: { children: React.ReactNode }) {\n  return <${layout.comp} ${layout.props}>{children}</${layout.comp}>;\n}\n`);
});

console.log('Routing generated successfully.');
