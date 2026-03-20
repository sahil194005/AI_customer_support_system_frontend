import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import shared components, pipes, and directives here as they are created
// Example:
// import { ButtonComponent } from './components/button/button.component';
// import { ModalComponent } from './components/modal/modal.component';
// import { LoaderComponent } from './components/loader/loader.component';

@NgModule({
  declarations: [
    // Add component declarations here
    // ButtonComponent,
    // ModalComponent,
    // LoaderComponent,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    // Export components, pipes, and directives for use in other modules
    // ButtonComponent,
    // ModalComponent,
    // LoaderComponent,
  ],
})
export class SharedModule { }
