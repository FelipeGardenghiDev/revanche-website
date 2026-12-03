import type { Metadata } from 'next';
import Image from 'next/image';
import { Download, Camera } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';
import { bandMembers } from '@/data/members';
import showGalleriesData from '@/data/show-galleries.json';
import { ShowPhotoGallery } from '@/components/fotos/ShowPhotoGallery';
import type { ShowPhotoAlbum } from '@/types/site';

export const metadata: Metadata = {
  title: 'Galeria de Fotos',
  description:
    'Galeria oficial de fotos dos shows da Banda Revanche, retratos dos integrantes e pasta de imprensa em alta resolução.',
  alternates: {
    canonical: `${siteConfig.url}/fotos`,
  },
};

const showAlbums = showGalleriesData as ShowPhotoAlbum[];

export default function FotosPage() {
  return (
    <div className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <Container size="lg">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs sm:text-sm font-black text-[#E5392B] uppercase tracking-widest">
            Galeria & Acervo
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#D9CDB5] uppercase tracking-wider">
            FOTOS DOS SHOWS
          </h1>
          <p className="text-base sm:text-lg text-[#D9CDB5]/90 leading-relaxed font-medium">
            Reviva os melhores momentos das apresentações da Banda Revanche. Clique em qualquer foto para abrir em tela cheia ou baixar.
          </p>
        </div>

        {/* Galeria Interativa de Shows (.webp otimizado + Lightbox) */}
        <div className="mb-24">
          <ShowPhotoGallery albums={showAlbums} />
        </div>

        {/* Fotos Individuais dos Integrantes */}
        <div className="mb-20 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#D9CDB5] uppercase tracking-wider">
              RETRATOS DOS INTEGRANTES
            </h2>
            <p className="text-sm text-[#D9CDB5]/80">
              Fotos individuais dos músicos para cartazes, flyers e matérias de imprensa.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {bandMembers.map((member) => (
              <div
                key={member.slug}
                className="bg-[#000000]/80 border-2 border-[#D9CDB5]/30 hover:border-[#AB2217] p-3 sm:p-5 rounded-lg shadow-xl flex flex-col justify-between items-center text-center space-y-3 sm:space-y-4 group transition-all"
              >
                <div className="w-full space-y-3 sm:space-y-4">
                  <div className="w-full aspect-[2/3] relative overflow-hidden rounded border-2 border-[#D9CDB5]/40 group-hover:border-[#AB2217] transition-colors bg-[#0a0a0a]">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover object-top group-hover:scale-105 transition-transform duration-500 ${member.imagePosition || ''}`}
                    />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-lg font-black text-[#D9CDB5] group-hover:text-[#AB2217] transition-colors leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs font-bold text-[#D9CDB5]/80 uppercase mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <a
                  href={member.image}
                  download={`${member.slug}-banda-revanche.jpg`}
                  className="w-full py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase border border-[#D9CDB5]/30 text-[#D9CDB5] hover:border-[#AB2217] hover:text-[#AB2217] rounded flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Baixar Foto</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Box Drive Media Kit Geral */}
        <div className="p-6 sm:p-12 bg-[#000000]/90 border-2 border-[#AB2217] rounded-lg text-center max-w-3xl mx-auto space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-[#AB2217]/20 border border-[#AB2217] flex items-center justify-center mx-auto text-[#AB2217]">
            <Camera className="w-7 h-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#D9CDB5] uppercase">
            Pasta Completa de Imprensa & Mídia
          </h2>
          <p className="text-base text-[#D9CDB5]/90 max-w-xl mx-auto">
            Acesse nossa pasta em nuvem com arquivos vetorizados, fotos de palco sem compressão e logotipos com fundo transparente.
          </p>
          <div>
            <Button
              href={siteConfig.mediaKitUrl}
              variant="primary"
              size="md"
              isExternal
              className="w-full sm:w-auto gap-2 font-bold"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Abrir Pasta de Imprensa no Google Drive</span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
