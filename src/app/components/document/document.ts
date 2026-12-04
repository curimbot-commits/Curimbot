import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { Auth as AuthService } from '../authentication/auth/auth';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { DocumentService } from '../../services/api/document.service';
import { DocumentWithMetadata, Document } from '../../domain/models/document.model';
import { Subject, Subscription } from 'rxjs';
import { takeUntil, switchMap, finalize } from 'rxjs/operators';
import { LucideAngularModule } from 'lucide-angular';
import { AlertService } from '@shared/components/alert/alert.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CurimChat } from '../curim-chat/curim-chat';
import { CurimVoice } from '../curim-voice/curim-voice';



/**
 * Componente principal para gestión de documentos.
 * Soporta: carga, subida (drag & drop), descarga, eliminación, filtrado, paginación y visualización.
 * Integra Curim (chat y voz) para asistencia IA.
 */
@Component({
  selector: 'app-document',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    DecimalPipe,
    LucideAngularModule,
    TranslateModule,
  ],
  templateUrl: './document.html',
  styleUrl: './document.css',
})
export class DocumentComponent implements OnInit, OnDestroy {
  @ViewChild(CurimVoice) curimVoice!: CurimVoice;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  @ViewChild(CurimChat) curimChat!: CurimChat;

  private destroy$ = new Subject<void>();
  private pageRequest?: Subscription;

  viewedDocuments = new Set<number>();
  activeFilter: 'all' | 'pdf' | 'docx' | 'txt' = 'all';
  documents: DocumentWithMetadata[] = [];
  loading = false;

  // Upload state
  isUploading = false;
  uploadQueue: { name: string; status: 'uploading' | 'done' | 'error'; progress: number }[] = [];

  currentPage = 0;
  itemsPerPage = 5;
  totalDocuments = 0;

  private documentService = inject(DocumentService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private alertService = inject(AlertService);
  private translate = inject(TranslateService);

  /** Solo un administrador ve la opción de eliminar */
  get isAdmin(): boolean {
    return this.authService.getCurrentUser()?.role === 'admin';
  }

  // ==================== CICLO DE VIDA ====================

  ngOnInit(): void {
    this.loadDocuments();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ==================== INTERACCIÓN CON CURIM ====================

  /** Abre el chat de Curim */
  openCurimText(): void {
    this.curimChat?.toggle();
  }



  // ==================== SUBIDA DE ARCHIVOS ====================

  /** Abre el selector de archivos nativo */
  openFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  /**
   * Procesa archivos seleccionados desde input file.
   * Sube al backend y recarga la lista.
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    this.startUpload(Array.from(input.files));
    input.value = ''; // reset so same file can be re-selected
  }

  private startUpload(files: File[]): void {
    this.isUploading = true;
    this.uploadQueue = files.map(f => ({ name: f.name, status: 'uploading', progress: 0 }));

    // Simulate per-file progress animation
    this.uploadQueue.forEach((item, idx) => {
      const interval = setInterval(() => {
        item.progress = Math.min(item.progress + Math.random() * 18 + 5, 90);
      }, 200 + idx * 80);

      setTimeout(() => clearInterval(interval), 2000 + idx * 300);
    });

    this.loading = true;
    this.documentService
      .uploadDocuments(files)
      .pipe(
        takeUntil(this.destroy$),
        switchMap(() => new Promise(resolve => setTimeout(resolve, 800))),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: () => {
          this.loadPage(0);
          this.uploadQueue.forEach(q => { q.progress = 100; q.status = 'done'; });
          this.alertService.success(this.translate.instant('document.alerts.uploadSuccess'), '');
          setTimeout(() => { this.isUploading = false; this.uploadQueue = []; }, 2000);
        },
        error: () => {
          this.uploadQueue.forEach(q => { q.status = 'error'; });
          this.alertService.error(this.translate.instant('document.alerts.uploadError'), '');
          setTimeout(() => { this.isUploading = false; this.uploadQueue = []; }, 3000);
        },
      });
  }


  // ==================== DRAG & DROP ====================

  isDragOver = false;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
  }

  /**
   * Procesa archivos soltados en el área de drag & drop.
   * Usa misma lógica que `onFileSelected`.
   */
  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    if (!event.dataTransfer?.files.length) return;
    this.startUpload(Array.from(event.dataTransfer.files));
  }

  // ==================== CARGA Y FILTRO ====================

  /** Carga la primera página de documentos del usuario autenticado */
  loadDocuments(): void {
    this.loadPage(0);
  }

  /**
   * Pide una página al servidor con el filtro activo. Una carga nueva anula
   * la anterior: así nunca se pinta una respuesta que llegó tarde.
   */
  private loadPage(page: number, errorKey = 'document.alerts.loadError'): void {
    this.loading = true;
    this.pageRequest?.unsubscribe();

    this.pageRequest = this.documentService
      .listDocuments({
        skip: page * this.itemsPerPage,
        limit: this.itemsPerPage,
        fileType: this.activeFilter === 'all' ? undefined : this.activeFilter,
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.totalDocuments = response.total || 0;
          // La página pudo quedar vacía tras eliminar: se va a la última que exista
          if (page > 0 && page >= this.totalPages) {
            this.loadPage(Math.max(0, this.totalPages - 1), errorKey);
            return;
          }
          this.documents = response.items || [];
          this.currentPage = page;
          this.loading = false;
        },
        error: (error) => {
          this.loading = false;
          this.documents = [];
          this.totalDocuments = 0;

          if (error.status === 401) {
            return;
          }

          // Otros errores: sí muestra alerta
          this.alertService.error(
            this.translate.instant(error.backendDetail || errorKey),
            ''
          );
        },
      });
  }

  /**
   * Filtra documentos por tipo de archivo.
   */
  filterDocuments(type: 'all' | 'pdf' | 'docx' | 'txt'): void {
    this.activeFilter = type;
    this.loadPage(0, 'document.alerts.filterError');
  }

  // ==================== ACCIONES SOBRE DOCUMENTOS ====================

  /**
   * Descarga un documento como archivo.
   */
  downloadDocument(doc: DocumentWithMetadata): void {
    this.documentService
      .downloadDocument(+doc.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = doc.filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);

          this.alertService.success(this.translate.instant('document.alerts.downloadComplete', { name: doc.filename }), '');
        },
        error: () => {
          this.alertService.error(this.translate.instant('document.alerts.downloadError'), '');
        },
      });
  }

  /**
   * Elimina un documento tras confirmación.
   */
  deleteDocument(document: DocumentWithMetadata): void {
    this.alertService.confirm(this.translate.instant('document.alerts.deleteConfirm', { name: document.filename }), '').then((confirmed) => {
      if (!confirmed) return;

      this.documentService
        .deleteDocument(+document.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadPage(this.currentPage);
            this.alertService.success(this.translate.instant('document.alerts.deleteSuccess', { name: document.filename }), '');
          },
          error: () => {
            this.alertService.error(this.translate.instant('document.alerts.deleteError'), '');
          },
        });
    });
  }

  /**
   * Marca como revisado un documento heredado de una cuenta eliminada.
   */
  markReviewed(document: DocumentWithMetadata): void {
    this.documentService
      .markReviewed(+document.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          document.pending_review = false;
          document.review_reason = null;
          this.alertService.success(this.translate.instant('document.review.done', { name: document.filename }), '');
        },
        error: () => this.alertService.error(this.translate.instant('document.review.error'), ''),
      });
  }

  /**
   * Visualiza un documento en nueva pestaña.
   */
  viewDocument(doc: DocumentWithMetadata): void {
    this.documentService
      .downloadDocument(+doc.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blob) => {
          // Asegurar que el Blob tenga el MIME type correcto para que el navegador lo abra en el visor
          const mimeType = this.getMimeTypeFromFileType(doc.file_type);
          const typedBlob = new Blob([blob], { type: mimeType });
          const url = window.URL.createObjectURL(typedBlob);
          window.open(url, '_blank');
          this.viewedDocuments.add(+doc.id);
        },
        error: () => {
          this.alertService.error(this.translate.instant('document.alerts.viewError', { name: doc.filename }), '');
        },
      });
  }

  // ==================== ESTILOS Y FORMATOS ====================

  /** Color de fondo según tipo de archivo */
  getDocumentColor(fileType: string): string {
    switch (fileType) {
      case 'pdf':
        return 'bg-danger';
      case 'docx':
        return 'bg-info';
      case 'txt':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  }

  /** Clase de ícono según tipo de archivo */
  getDocumentIconClass(document: DocumentWithMetadata): string {
    switch (document.file_type) {
      case 'pdf':
        return 'fas fa-file-pdf text-red-500';
      case 'docx':
        return 'fas fa-file-word text-blue-500';
      case 'txt':
        return 'fas fa-file-alt text-gray-500';
      default:
        return 'fas fa-file text-gray-500';
    }
  }

  getDocumentIconClassFromFileType(fileType: string): string {
    switch (fileType) {
      case 'pdf':
        return 'fas fa-file-pdf';
      case 'docx':
        return 'fas fa-file-word';
      case 'txt':
        return 'fas fa-file-alt';
      default:
        return 'fas fa-file';
    }
  }

  /** Convierte a modelo `Document` interno */
  mapToDocument(doc: DocumentWithMetadata): Document {
    return {
      id: Number(doc.id),
      filename: doc.filename,
      mimetype: this.getMimeTypeFromFileType(doc.file_type),
      size: doc.size,
      file_type: doc.file_type,
      text: '',
      blob_enc: '',
      created_at: new Date(doc.created_at).toISOString(),
    };
  }

  private getMimeTypeFromFileType(fileType: string): string {
    switch (fileType) {
      case 'pdf':
        return 'application/pdf';
      case 'docx':
        return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      case 'txt':
        return 'text/plain';
      default:
        return 'application/octet-stream';
    }
  }

  // ==================== PAGINACIÓN ====================

  get totalPages(): number {
    return Math.ceil(this.totalDocuments / this.itemsPerPage);
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  /** page: número que ve el usuario (empieza en 1) */
  onPageChange(page: number): void {
    if (page > 0 && page <= this.totalPages) {
      this.loadPage(page - 1);
    }
  }

  // ==================== FORMATOS ADICIONALES ====================


  /** Convierte bytes a MB con 2 decimales */
  formatBytesToMB(bytes: any): string {
    const numBytes = Number(bytes);
    if (!numBytes) return '0 MB';
    const mb = numBytes / 1024 / 1024;
    return `${mb.toFixed(2)} MB`;
  }
}
