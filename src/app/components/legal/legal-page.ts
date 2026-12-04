import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { map, startWith } from 'rxjs';

import { HeaderComponent } from 'src/app/shared/components/header/header.component';
import { FooterComponent } from 'src/app/shared/components/footer/footer.component';
import { LEGAL, LEGAL_UPDATED, LegalDoc, LegalLang } from './legal-content';

/**
 * Política de Privacidad y Términos y Condiciones (ruta /privacy y /terms).
 * El documento a mostrar llega en `data.doc` de la ruta; el idioma sigue al de la app.
 */
@Component({
  selector: 'app-legal-page',
  standalone: true,
  imports: [RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './legal-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPageComponent {
  private translate = inject(TranslateService);
  private route = inject(ActivatedRoute);

  readonly docKey = this.route.snapshot.data['doc'] as LegalDoc;

  private readonly lang = toSignal(
    this.translate.onLangChange.pipe(
      map((e) => e.lang),
      startWith(this.translate.currentLang || this.translate.defaultLang || 'es'),
      map((l): LegalLang => (l?.startsWith('en') ? 'en' : 'es'))
    ),
    { requireSync: true }
  );

  readonly doc = computed(() => LEGAL[this.lang()][this.docKey]);
  readonly otherLink = computed(() => (this.docKey === 'privacy' ? '/terms' : '/privacy'));
  readonly otherTitle = computed(() => LEGAL[this.lang()][this.docKey === 'privacy' ? 'terms' : 'privacy'].title);
  /** Fecha de vigencia en el idioma actual (Intl: la app no registra datos de locale de Angular). */
  readonly updated = computed(() =>
    new Intl.DateTimeFormat(this.lang() === 'en' ? 'en-US' : 'es', { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(`${LEGAL_UPDATED}T00:00:00Z`))
  );
}
