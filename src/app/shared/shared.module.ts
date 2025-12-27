import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

// Material Imports
import { MaterialModule } from './material.module';

// Components
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { LoadingComponent } from './components/loading/loading.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';

// Pipes
import { LocalizePipe } from './pipes/localize.pipe';
import { SafeHtmlPipe } from './pipes/safe-html.pipe';

// Directives
import { AutoFocusDirective } from './directives/auto-focus.directive';

const COMPONENTS = [
  HeaderComponent,
  FooterComponent,
  SidebarComponent,
  LoadingComponent,
  ConfirmDialogComponent,
  EmptyStateComponent
];

const PIPES = [
  LocalizePipe,
  SafeHtmlPipe
];

const DIRECTIVES = [
  AutoFocusDirective
];

@NgModule({
  declarations: [
    ...COMPONENTS,
    ...PIPES,
    ...DIRECTIVES
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    TranslateModule,
    MaterialModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    TranslateModule,
    MaterialModule,
    ...COMPONENTS,
    ...PIPES,
    ...DIRECTIVES
  ]
})
export class SharedModule { }