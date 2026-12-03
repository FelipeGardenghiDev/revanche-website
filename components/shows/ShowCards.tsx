import React from 'react';
import { Ticket, MapPin, Calendar as CalendarIcon, Clock } from 'lucide-react';
import type { Show } from '@/types/show';
import { Button } from '@/components/ui/Button';

interface ShowCardsProps {
  shows: Show[];
}

export const ShowCards: React.FC<ShowCardsProps> = ({ shows }) => {
  return (
    <div className="lg:hidden overflow-hidden rounded-lg border-2 border-[#AB2217]/60 shadow-[0_0_25px_rgba(0,0,0,0.8)] bg-[#000000]/85 backdrop-blur-md">
      <div className="border-b-2 border-[#AB2217] bg-[#100404] px-5 py-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-[#D9CDB5] uppercase tracking-wider">
          <CalendarIcon className="w-4 h-4 text-[#AB2217] shrink-0" />
          <span>Datas Confirmadas</span>
        </div>
        <span className="text-[11px] sm:text-xs font-bold text-[#D9CDB5]/60 uppercase tracking-widest shrink-0">
          Turnê Oficial
        </span>
      </div>

      <div className="divide-y divide-[#D9CDB5]/10">
        {shows.map((show, index) => {
          const isConfirmed = show.status === 'confirmado';

          return (
            <div
              key={`${show.data}-${show.local}-${index}`}
              className="p-5 space-y-4"
            >
              {/* Data em Destaque */}
              <div className="flex items-center gap-3 text-[#D9CDB5]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#AB2217] shrink-0" />
                <span className="text-xl font-black uppercase tracking-wider">
                  {show.data}
                </span>
              </div>

              {/* Local & Cidade */}
              <div className="space-y-1">
                <div className="text-lg font-bold text-[#D9CDB5]">{show.local}</div>
                <div className="text-sm font-medium text-[#D9CDB5]/70 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#AB2217] shrink-0" />
                  <span>{show.cidade}</span>
                </div>
              </div>

              {/* Botão de Ingressos / Status */}
              <div className="pt-1">
                {isConfirmed && show.ingresso_url ? (
                  <Button
                    href={show.ingresso_url}
                    variant="primary"
                    size="sm"
                    fullWidth
                    isExternal
                    className="gap-2 text-xs uppercase py-3 shadow-lg"
                  >
                    <Ticket className="w-4 h-4 shrink-0" />
                    <span>{show.ingresso_texto || 'Garantir Ingresso'}</span>
                  </Button>
                ) : (
                  <div className="w-full py-2.5 px-4 bg-[#D9CDB5]/10 border border-[#D9CDB5]/30 text-[#D9CDB5] text-center text-xs font-bold uppercase rounded tracking-wider flex items-center justify-center gap-2 cursor-default">
                    <Clock className="w-3.5 h-3.5 text-[#AB2217] shrink-0" />
                    <span>Informações em Breve</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
