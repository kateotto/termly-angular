import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  isOpen = input<boolean>(false);
  title = input<string>('');

  closed = output<void>();

  onBackdropClick(): void {
    this.closed.emit();
  }

  onContentClick(event: MouseEvent): void {
    event.stopPropagation();
  }
}
