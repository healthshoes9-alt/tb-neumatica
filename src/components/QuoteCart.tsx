import { Product, QuoteItem } from '../types';
import { ShoppingBag, X, Trash2, Send, Plus, Minus, MessageSquare, ShieldCheck } from 'lucide-react';

interface QuoteCartProps {
  cart: QuoteItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

export default function QuoteCart({ cart, onUpdateQty, onRemoveItem, onClose, isOpen }: QuoteCartProps) {
  if (!isOpen) return null;

  const totalItemsCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleSendQuote = () => {
    if (cart.length === 0) return;

    // Formatting elegant WhatsApp specifications
    let quoteSummary = `*SOLICITUD DE COTIZACIÓN - TB NEUMÁTICA*\n`;
    quoteSummary += `============================\n`;
    quoteSummary += `Solicito cotización formal de los siguientes equipos neumáticos:\n\n`;

    cart.forEach((item, index) => {
      quoteSummary += `*${index + 1}. ${item.product.name}*\n`;
      quoteSummary += `   • Categoría: ${item.product.categoryLabel}\n`;
      quoteSummary += `   • Marca: ${item.product.brand}\n`;
      quoteSummary += `   • Potencia Motor: ${item.product.specs.hp}\n`;
      quoteSummary += `   • Cantidad Suministro: ${item.quantity} unidades\n`;
      if (item.customRequests) {
        quoteSummary += `   • Requerimiento especial: ${item.customRequests}\n`;
      }
      quoteSummary += `\n`;
    });

    quoteSummary += `============================\n`;
    quoteSummary += `Favor de contactarme para cotizar flete a planta, puesta en marcha certificada y plazos de entrega.\n`;
    
    const encodedText = encodeURIComponent(quoteSummary);
    const waUrl = `https://wa.me/524771361031?text=${encodedText}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Dark overlay backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-surface/80 backdrop-blur-sm transition-opacity" 
      />

      {/* Slide-out drawer panel */}
      <div className="relative w-full max-w-md bg-surface-container border-l border-outline-variant/50 h-full flex flex-col shadow-2xl z-10 animate-slideLeft text-left">
        {/* Drawer Header */}
        <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-highest">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-secondary-container" size={20} />
            <span className="font-sans font-extrabold text-base text-on-surface">Tu Solicitud de Cotización</span>
            <span className="font-mono text-2xs bg-secondary-container/10 text-secondary border border-secondary/20 rounded-full px-2 py-0.5">
              {totalItemsCount}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-outline hover:text-on-surface hover:bg-surface-bright transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body (Items) */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4 no-scrollbar">
          {cart.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-8 text-outline">
              <ShoppingBag size={48} className="text-outline-variant/50 mb-3 animate-pulse" />
              <h4 className="font-sans font-bold text-sm text-on-surface mb-1">El carrito de cotización está vacío</h4>
              <p className="text-xs text-on-surface-variant max-w-[85%] leading-relaxed">
                Navega en nuestro catálogo técnico y agrega compresores o secadores para previsualizar y solicitar tu cotización por WhatsApp.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-xl relative flex flex-col gap-3 hover:border-outline/40 transition-all"
                >
                  <button 
                    onClick={() => onRemoveItem(item.product.id)}
                    className="absolute top-3 right-3 text-outline hover:text-error transition-colors cursor-pointer"
                    title="Remover de lista"
                  >
                    <Trash2 size={14} />
                  </button>

                  {/* Header info */}
                  <div className="flex gap-3 items-center text-left">
                    <img
                      alt={item.product.name}
                      src={item.product.image}
                      className="h-12 w-12 object-cover bg-surface p-1 rounded border border-outline-variant/30 shrink-0"
                    />
                    <div className="max-w-[75%] truncate">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-outline block">{item.product.brand}</span>
                      <h5 className="font-sans font-bold text-xs text-on-surface truncate">{item.product.name}</h5>
                      <p className="font-mono text-[10px] text-secondary-container font-medium">{item.product.specs.hp} • {item.product.specs.flowRate}</p>
                    </div>
                  </div>

                  <div className="h-[1px] bg-outline-variant/10 my-0.5" />

                  {/* Qty controller & inline customization note info */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 bg-surface rounded border border-outline-variant/30 p-1">
                      <button
                        onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                        className="p-1 rounded text-outline hover:text-on-surface transition-colors cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-mono text-xs font-bold w-6 text-center text-on-surface">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="p-1 rounded text-outline hover:text-on-surface transition-colors cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span className="text-[10px] font-sans font-medium text-tertiary flex items-center gap-1">
                      <ShieldCheck size={12} /> Garantía 1 Año
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-outline-variant/30 bg-surface-container-low text-left flex flex-col gap-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-outline uppercase tracking-wider font-mono text-[10px]">Total de Equipos:</span>
              <span className="font-mono font-bold text-secondary text-sm">{totalItemsCount} Unidades</span>
            </div>

            <button
              onClick={handleSendQuote}
              className="w-full py-3 px-4 rounded bg-tertiary hover:shadow-[0_0_15px_rgba(42,229,0,0.4)] text-on-tertiary transition-all font-bold uppercase tracking-wider text-xs font-mono flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Send size={14} /> Solicitar Cotización por WhatsApp ➜
            </button>

            <span className="text-[10px] text-outline text-center block">
              Al confirmar, se abrirá WhatsApp con el formato detallado de tu cotización lista para ser procesada por nuestros ingenieros de ventas en León.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
