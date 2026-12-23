'use client';
import type { ResultItem } from '@/app/lib/types';
import ResultsTable from '@/app/ui/results/results-table';
import ZoomWrapper from '@/app/ui/zoom-wrapper';
import { Fragment } from 'react';

export default function ResultsContent({
  results,
  canEdit,
  year,
}: Readonly<{ results: ResultItem[]; canEdit?: boolean; year: number }>) {
  const tables = results.map((result, index) => {
    const heading = <h3 className={`sr-only`}>{index + 1}. feltöltött eredmény</h3>;
    if (result.url == null) {
      return (
        <Fragment key={result.key}>
          {heading}
          <p className={`prose p-2 text-balance text-gray-900 dark:text-white`}>Valami hiba történt.</p>
        </Fragment>
      );
    }
    switch (result.type) {
      case 'application/pdf': {
        const pdfIframe = new URL(`https://docs.google.com/viewerng/viewer`);
        pdfIframe.searchParams.set('url', result.url);
        pdfIframe.searchParams.set('embedded', 'true');

        return (
          <Fragment key={result.key}>
            {heading}
            <ResultsTable file={result.url} canEdit={canEdit} title={result.result} fileKey={result.key} year={year}>
              <object
                data={result.url}
                type={result.type}
                className={`flex h-144 w-full flex-col sm:h-svh`}
                title={`PDF megjelenítő`}
              >
                {/* oxlint-disable-next-line react/iframe-missing-sandbox -- Google's viewer loses its controls without allow-same-origin, which the rule rejects; the frame is cross-origin anyway */}
                <iframe
                  title={`PDF megjelenítő`}
                  src={pdfIframe.toString()}
                  loading={'eager'}
                  className={`size-full`}
                  allow={`fullscreen`}
                ></iframe>
                <p className="prose p-0.5 text-sm text-balance text-gray-900 dark:text-white">
                  Ez az eszköz nem támogatja a PDF-ek megjelenítését{' '}
                  <span className={`browser:inline-block hidden`}>böngészőben</span>
                  <span className={`standalone:inline-block hidden`}>progresszív web alkalmazásban</span>. Helyette a
                  Google Docs Viewer van használva. Ez külső szolgáltatás, ezért ha nem jelenik meg semmi, akkor másik
                  fülre lapozással újra próbálhatod, vagy próbáld meg{' '}
                  <a className={`decoration-primary text-primary dark:text-primary-400`} href={result.url}>
                    letölteni a PDF-et
                  </a>
                  , vagy nyisd meg asztali webböngészőben.
                </p>
              </object>
            </ResultsTable>
          </Fragment>
        );
      }
      default:
        return (
          <Fragment key={result.key}>
            {heading}
            <ResultsTable file={result.url} canEdit={canEdit} title={result.result} fileKey={result.key} year={year}>
              <div className={`sm:mx-auto`}>
                <ZoomWrapper>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img id={result.key} alt={result.url} src={result.url} className={`size-auto`} />
                </ZoomWrapper>
              </div>
            </ResultsTable>
          </Fragment>
        );
    }
  });
  return tables.length > 0 ? (
    tables
  ) : (
    <p className={`prose mx-auto p-4 text-gray-900 dark:text-white`}>Nincs eredmény az adott sportágban.</p>
  );
}
