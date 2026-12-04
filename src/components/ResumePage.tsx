import {useEffect} from 'react';
import {ArrowLeft, Download, ExternalLink} from 'lucide-react';
import {Navbar} from './Navbar';
import {Footer} from './Footer';

const RESUME_PDF = '/Anikpeh_Jubilee_CV.pdf';

export function ResumePage() {
  useEffect(() => {
    document.title = 'Resume | Anikpeh Jubilee';
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1116] text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-32 md:pt-40 pb-20">
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-[#60A5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Portfolio
          </a>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-3">
              Anikpeh Jubilee
            </p>
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl">
              Resume
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/download-resume"
              download="Anikpeh_Jubilee_CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14181f] border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:border-[#3B82F6] hover:text-[#60A5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Open in New Tab
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14181f] shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
          <iframe
            src={RESUME_PDF}
            title="Anikpeh Jubilee resume PDF"
            className="hidden sm:block h-[80vh] min-h-[600px] w-full"
          />
          <p className="px-6 py-10 text-center text-sm leading-relaxed text-gray-300 sm:hidden">
            PDF preview may not be available on this device. Use Download Resume or Open in New
            Tab to view the file.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
