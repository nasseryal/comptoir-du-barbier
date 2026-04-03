"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { Product } from "@/types";
import AnimatedSection from "@/components/ui/AnimatedSection";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function Boutique() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const handleAdd = (product: Product) => {
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section className="py-20 md:py-28 px-6 pb-32">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Boutique</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Nos produits
          </h1>
          <p className="font-body text-gris text-base max-w-lg mx-auto">
            Les mêmes produits que nous utilisons au salon, disponibles chez vous.
          </p>
          <div className="gold-line mx-auto mt-4" />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <AnimatedSection key={product.id} delay={index * 0.1}>
              <div className="bg-noir-card border border-or/10 p-6 h-full flex flex-col group hover:border-or/30 transition-colors duration-300">
                {/* Image placeholder */}
                <div className="w-full h-36 sm:h-44 mb-4 bg-noir-light flex items-center justify-center">
                  <span className="text-4xl opacity-30">🧴</span>
                </div>

                <span className="font-body text-xs text-or uppercase tracking-wider mb-2">{product.category}</span>
                <h3 className="font-display text-base font-semibold text-blanc mb-2 group-hover:text-or transition-colors">
                  {product.name}
                </h3>
                <p className="font-body text-sm text-gris leading-relaxed mb-4 flex-grow">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <p className="font-display text-xl font-bold text-or">{product.price}€</p>
                  <button
                    onClick={() => handleAdd(product)}
                    className={`px-4 py-3 text-sm font-body font-semibold uppercase tracking-wider transition-all duration-300 ${
                      addedId === product.id
                        ? "bg-or text-noir"
                        : "border border-or text-or hover:bg-or hover:text-noir"
                    }`}
                  >
                    {addedId === product.id ? "✓ Ajouté" : "Ajouter"}
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-8">
          <p className="font-body text-xs text-gris">Démonstration — aucun achat réel</p>
        </AnimatedSection>
      </div>

      {/* Barre panier fixe en bas */}
      {totalItems > 0 && !ordered && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-noir-card border-t border-or/20 px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-body text-sm text-gris-light">
                <span className="text-or font-semibold">{totalItems}</span> article{totalItems > 1 ? "s" : ""}
              </span>
              <span className="font-display text-xl font-bold text-or">{totalPrice.toFixed(2)}€</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCart(!showCart)}
                className="px-4 py-2 border border-or/30 text-gris-light font-body text-sm hover:text-or hover:border-or transition-colors"
              >
                {showCart ? "Fermer" : "Voir le panier"}
              </button>
              <button
                onClick={() => setOrdered(true)}
                className="px-6 py-2 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all"
              >
                Commander
              </button>
            </div>
          </div>

          {/* Détails du panier */}
          {showCart && (
            <div className="max-w-5xl mx-auto mt-4 border-t border-or/10 pt-4 space-y-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between">
                  <span className="font-body text-sm text-gris-light">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-body text-sm text-or">
                    {(item.product.price * item.quantity).toFixed(2)}€
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Confirmation commande */}
      {ordered && (
        <div className="fixed inset-0 z-60 bg-noir/90 flex items-center justify-center px-6">
          <div className="bg-noir-card border border-or/20 p-8 max-w-md text-center">
            <span className="text-5xl mb-4 block">🎉</span>
            <h3 className="font-display text-2xl font-bold text-or mb-3">Commande confirmée !</h3>
            <p className="font-body text-gris-light mb-6">
              Ceci est une démonstration. Aucune commande n&apos;a été passée.
            </p>
            <button
              onClick={() => { setOrdered(false); setCart([]); setShowCart(false); }}
              className="px-6 py-3 border border-or text-or font-body text-sm uppercase tracking-wider hover:bg-or hover:text-noir transition-all"
            >
              Retour à la boutique
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
