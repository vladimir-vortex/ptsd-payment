import { NgModule } from '@angular/core';
import { ExtraOptions, RouterModule, Routes } from '@angular/router';
import { LangGuard } from './lang/lang.guard';
import { AboutComponent } from './pages/about/about.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { PtsdTestFablesStartComponent } from './pages/ptsd-test-fables-start/ptsd-test-fables-start.component';
import { PtsdTestFablesComponent } from './pages/ptsd-test-fables/ptsd-test-fables.component';
import { PtsdTestLusherStartComponent } from './pages/ptsd-test-lusher-start/ptsd-test-lusher-start.component';
import { PtsdTestLusherComponent } from './pages/ptsd-test-lusher/ptsd-test-lusher.component';
import { PtsdTestResultComponent } from './pages/ptsd-test-result/ptsd-test-result.component';
import { PtsdTestStartComponent } from './pages/ptsd-test-start/ptsd-test-start.component';
import { PtsdTestComponent } from './pages/ptsd-test/ptsd-test.component';
import { TermsOfUseComponent } from './pages/terms-of-use/terms-of-use.component';
import { PaymentReturnComponent } from './pages/payment-return/payment-return.component';
import { TestAuthGuard } from './guards/test-auth.guard';
import { AuthorComponent } from './pages/author/author.component';
import { PtsdAuthRequestComponent } from './pages/ptsd-auth-request/ptsd-auth-request.component';
import { PtsdAuthVerifyComponent } from './pages/ptsd-auth-verify/ptsd-auth-verify.component';
import { PtsdPaymentComponent } from './pages/ptsd-payment/ptsd-payment.component';
import { LangRedirectComponent } from './lang/lang-redirect.component';
import { PtsdTestCompleteComponent } from './pages/ptsd-test-complete/ptsd-test-complete.component';
import { PricingComponent } from './pages/pricing/pricing.component';

const routes: Routes = [
  // Роуты без языка
  { path: '', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'about', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'author', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'terms-of-use', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'privacy-policy', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'payment-return', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/auth-request', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/auth-verify', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/payment', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test-result/:id', component: LangRedirectComponent, title: 'Redirecting...' },
  { path: 'ptsd-test/complete', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/fables/start', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/lusher/start', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/lusher', component: LangRedirectComponent, pathMatch: 'full', title: 'Redirecting...' },
  { path: 'ptsd-test/question/:question', component: LangRedirectComponent, title: 'Redirecting...' },
  { path: 'ptsd-test/fables/:question', component: LangRedirectComponent, title: 'Redirecting...' },

  // Роуты с языком
  {
    path: ':lang/ptsd-test/auth-request',
    component: PtsdAuthRequestComponent,
    resolve: [LangGuard],
    title: 'Auth Request',
  },
  {
    path: ':lang/ptsd-test/auth-verify',
    component: PtsdAuthVerifyComponent,
    resolve: [LangGuard],
    title: 'Auth Verify',
  },
  {
    path: ':lang/ptsd-test/payment',
    component: PtsdPaymentComponent,
    resolve: [LangGuard],
    title: 'Payment',
  },
  {
    path: ':lang/payment-return',
    component: PaymentReturnComponent,
    resolve: [LangGuard],
    title: 'Payment Return',
  },
  {
    path: ':lang/ptsd-test',
    canActivate: [TestAuthGuard],
    resolve: [LangGuard],
    children: [
      { path: '', component: PtsdTestStartComponent, title: 'PTSD Test — Start' },
      { path: 'question/:question', component: PtsdTestComponent, title: 'PTSD Test — Question' },
      { path: 'fables/start', component: PtsdTestFablesStartComponent, title: 'PTSD Test — Fables Start' },
      { path: 'fables/:question', component: PtsdTestFablesComponent, title: 'PTSD Test — Fables' },
      { path: 'lusher/start', component: PtsdTestLusherStartComponent, title: 'PTSD Test — Lusher Start' },
      { path: 'lusher', component: PtsdTestLusherComponent, title: 'PTSD Test — Lusher' },
      { path: 'complete', component: PtsdTestCompleteComponent, title: 'PTSD Test — Complete' },
    ]
  },
  { path: ':lang/pricing', component: PricingComponent, resolve: [LangGuard], title: 'Pricing' },
  { path: ':lang/terms-of-use', component: TermsOfUseComponent, resolve: [LangGuard], title: 'Terms of Use' },
  { path: ':lang/privacy-policy', component: PrivacyPolicyComponent, resolve: [LangGuard], title: 'Privacy Policy' },
  { path: ':lang/author', component: AuthorComponent, resolve: [LangGuard], title: 'Author' },
  { path: ':lang/about', component: AboutComponent, resolve: [LangGuard], title: 'About' },
  { path: ':lang/ptsd-test-result/:id', component: PtsdTestResultComponent, resolve: [LangGuard], title: 'Test Result' },
  { path: ':lang', component: HomeComponent, resolve: [LangGuard], title: 'Home' },
  { path: ':lang/:any-page', component: NotFoundComponent, resolve: [LangGuard], title: 'Not Found' },
  { path: '**', component: NotFoundComponent, title: 'Not Found' },
];

const routerOptions: ExtraOptions = {
  anchorScrolling: 'enabled',
  scrollPositionRestoration: 'top',
  onSameUrlNavigation: 'reload'
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule { }