import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { PtsdTestComponent } from './pages/ptsd-test/ptsd-test.component';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PtsdTestStartComponent } from './pages/ptsd-test-start/ptsd-test-start.component';
import { PtsdTestResultComponent } from './pages/ptsd-test-result/ptsd-test-result.component';
import { SharedModule } from './shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { PtsdTestLusherComponent } from './pages/ptsd-test-lusher/ptsd-test-lusher.component';
import { PtsdTestFablesComponent } from './pages/ptsd-test-fables/ptsd-test-fables.component';
import { TranslocoRootModule } from './transloco-root.module';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsOfUseComponent } from './pages/terms-of-use/terms-of-use.component';
import { PtsdTestFablesStartComponent } from './pages/ptsd-test-fables-start/ptsd-test-fables-start.component';
import { PtsdTestLusherStartComponent } from './pages/ptsd-test-lusher-start/ptsd-test-lusher-start.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AboutComponent } from './pages/about/about.component';
import { PaymentReturnComponent } from './pages/payment-return/payment-return.component';
import { AuthorComponent } from './pages/author/author.component';
import { PtsdAuthRequestComponent } from './pages/ptsd-auth-request/ptsd-auth-request.component';
import { PtsdAuthVerifyComponent } from './pages/ptsd-auth-verify/ptsd-auth-verify.component';
import { PtsdPaymentComponent } from './pages/ptsd-payment/ptsd-payment.component';
import { PtsdTestCompleteComponent } from './pages/ptsd-test-complete/ptsd-test-complete.component';
import { PricingComponent } from './pages/pricing/pricing.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    AuthorComponent,
    PtsdTestComponent,
    PtsdTestStartComponent,
    PtsdTestResultComponent,
    PtsdTestLusherStartComponent,
    PtsdTestLusherComponent,
    PtsdTestFablesStartComponent,
    PtsdTestFablesComponent,
    PrivacyPolicyComponent,
    PricingComponent,
    NotFoundComponent,
    TermsOfUseComponent,
    AboutComponent,
    PtsdAuthRequestComponent,
    PtsdAuthVerifyComponent,
    PtsdPaymentComponent,
    PaymentReturnComponent,
    PtsdTestCompleteComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    SharedModule,
    ReactiveFormsModule,
    TranslocoRootModule,
    CommonModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
