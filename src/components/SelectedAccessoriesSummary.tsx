import React from 'react';
import { ExportQuotePDFButton } from './QuotePDF';
import { Accessory } from '@/data/mockData';
import { Package, Pencil, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectedAccessoriesSummaryProps {
  accessories: Accessory[];
  onRemove: (id: string) => void;
  onSelectFullPackage: () => void;
  isFullPackage: boolean;
  totalAccessoriesCount: number;
  motorcyclePrice: number;
  motorcycleName?: string;
}

export const SelectedAccessoriesSummary = ({
  accessories,
  onRemove,
  onSelectFullPackage,
  isFullPackage,
  totalAccessoriesCount,
  motorcyclePrice,
  motorcycleName
}: SelectedAccessoriesSummaryProps) => {

  /* =======================
     ESTADOS
  ======================= */

  const [selectedInstallments, setSelectedInstallments] =
    React.useState<number>(12);

  const [simulatedMotorcyclePrice, setSimulatedMotorcyclePrice] =
    React.useState<number>(motorcyclePrice);

  const [isEditModalOpen, setIsEditModalOpen] =
    React.useState<boolean>(false);

  const [tempPrice, setTempPrice] =
    React.useState<number>(motorcyclePrice);

  React.useEffect(() => {
    setSimulatedMotorcyclePrice(motorcyclePrice);
    setTempPrice(motorcyclePrice);
  }, [motorcyclePrice]);

  /* =======================
     CÁLCULOS
  ======================= */

  const accessoriesTotal =
    accessories.reduce((sum, acc) => sum + acc.price, 0);

  const totalSimulated = simulatedMotorcyclePrice + accessoriesTotal;

  const safeInstallments =
    Number.isFinite(selectedInstallments) && selectedInstallments > 0
      ? selectedInstallments
      : 1;

  const installmentValueCalc = totalSimulated / safeInstallments;
  const motorcycleOnly = simulatedMotorcyclePrice / safeInstallments;
  const difference = installmentValueCalc - motorcycleOnly;

  const currentInstallmentValue = installmentValueCalc;

  /* =======================
     AÇÕES MODAL
  ======================= */

  const handleSavePrice = () => {
    setSimulatedMotorcyclePrice(tempPrice);
    setIsEditModalOpen(false);
  };

  /* =======================
     RENDER
  ======================= */

  return (
    <>
      <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg max-w-2xl mx-auto">

        {/* Pacote Full */}
        <button
          onClick={onSelectFullPackage}
          className={cn(
            "w-full mb-8 py-4 px-6 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all font-semibold",
            isFullPackage
              ? "bg-blue-50 text-blue-600 border-blue-400"
              : "border-blue-300 text-blue-600 hover:bg-blue-50"
          )}
        >
          <Package className="h-5 w-5" />
          Pacote Full - Todos os Acessórios
        </button>

        {/* Título */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Sua {motorcycleName || 'BMW F 850 GS'} pronta para entrega
        </h2>

        {/* VALOR PRINCIPAL COM EDIT */}
        <div className="mb-8 flex items-center gap-3">
          <div className="text-3xl font-bold text-gray-900">
            A partir de R$ {currentInstallmentValue.toLocaleString('pt-BR')} / mês
          </div>

          <button
            onClick={() => setIsEditModalOpen(true)}
            className="p-2 rounded-full border border-gray-300
                       hover:bg-gray-100 transition"
            title="Editar valor da moto (simulação)"
          >
            <Pencil className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="mb-8 space-y-1">
          <p className="text-gray-600">
            (Motocicleta + acessórios originais BMW)
          </p>

          <p className="text-base font-semibold text-gray-900">
            Valor da moto: R$ {simulatedMotorcyclePrice.toLocaleString('pt-BR')}
          </p>

          {simulatedMotorcyclePrice !== motorcyclePrice && (
            <p className="text-sm text-blue-600 font-medium">
              * Valor ajustado para simulação
            </p>
          )}
        </div>

        {/* SIMULAÇÃO */}
        <div className="mb-8 bg-blue-50 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4">
            Simulação de financiamento
          </h3>

          <div className="flex flex-col items-center gap-2 mb-6">
            <label className="font-bold text-blue-600">
              Parcelas
            </label>
            <input
              type="number"
              min={1}
              max={36}
              value={selectedInstallments}
              onChange={(e) =>
                setSelectedInstallments(Number(e.target.value))
              }
              className="w-40 px-4 py-3 rounded-xl border-2 border-blue-300
                         text-center text-lg font-bold text-blue-600"
            />
          </div>

          <div className="space-y-3 text-gray-700">
            <p>
              Sem acessórios:{' '}
              <strong className="text-blue-600">
                R$ {motorcycleOnly.toLocaleString('pt-BR')} / mês
              </strong>
            </p>

            <p>
              Com acessórios:{' '}
              <strong className="text-blue-600">
                R$ {installmentValueCalc.toLocaleString('pt-BR')} / mês
              </strong>
            </p>

            <p>
              Diferença mensal:{' '}
              <strong className="text-blue-600">
                + R$ {difference.toLocaleString('pt-BR')}
              </strong>
            </p>
          </div>
        </div>
        <button className="w-full mt-4 py-3 gradient-bmw text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity">
          Finalizar Configuração
        </button>
        <ExportQuotePDFButton
          motorcycleName={motorcycleName ?? 'BMW F 850 GS'}
          motorcyclePrice={simulatedMotorcyclePrice}
          accessories={accessories}
          accessoriesTotal={accessoriesTotal}
          total={simulatedMotorcyclePrice + accessoriesTotal}
          installments={safeInstallments}
          installmentValue={currentInstallmentValue}
        />
      </div>

      {/* MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">
                Editar valor da moto
              </h3>
              <button onClick={() => setIsEditModalOpen(false)}>
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <input
              type="number"
              value={tempPrice}
              onChange={(e) => setTempPrice(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-300
                         text-lg font-bold text-gray-900 mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 py-3 rounded-xl border font-semibold"
              >
                Cancelar
              </button>

              <button
                onClick={handleSavePrice}
                className="flex-1 py-3 rounded-xl bg-blue-700
                           text-white font-semibold hover:bg-blue-800"
              >
                Salvar
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-3 text-center">
              * Valor usado apenas para simulação
            </p>
          </div>
        </div>
      )}
    </>
  );
};
