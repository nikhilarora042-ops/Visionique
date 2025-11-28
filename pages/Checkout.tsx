import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Truck, CheckCircle, Loader2 } from 'lucide-react';
import { PaymentMethod } from '../types';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CARD);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prepare order details string for Formspree
  const orderDescription = cart
    .map(item => `${item.quantity}x ${item.name} (${item.selectedPower}${item.selectedColor ? `, ${item.selectedColor}` : ''})`)
    .join('\n');

  const handlePayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://formspree.io/f/meoblnvr", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        clearCart();
        navigate('/success');
      } else {
        alert("There was an issue processing your order. Please try again.");
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("There was an error connecting to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold text-vision-navy mb-4">Your cart is empty</h2>
            <button onClick={() => navigate('/shop')} className="text-vision-blue underline">Go back to shop</button>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-vision-ice/30 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-heading font-bold text-vision-navy mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-8 space-y-8">
            <form id="checkout-form" onSubmit={handlePayment} className="space-y-8">
                {/* Hidden fields for Formspree */}
                <input type="hidden" name="Order Summary" value={orderDescription} />
                <input type="hidden" name="Total Amount" value={`$${cartTotal.toFixed(2)}`} />
                <input type="hidden" name="Payment Method" value={paymentMethod} />

                {/* Shipping Details */}
                <div className="bg-white p-8 rounded-2xl shadow-sm">
                    <h2 className="text-xl font-bold text-vision-navy mb-6 flex items-center gap-2"><Truck className="text-vision-blue"/> Shipping Address</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">First Name</label>
                            <input required name="firstName" type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">Last Name</label>
                            <input required name="lastName" type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">Email</label>
                            <input required name="email" type="email" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                         <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">Address</label>
                            <input required name="address" type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">City</label>
                            <input required name="city" type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-semibold text-vision-navy">Zip Code</label>
                            <input required name="zipCode" type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vision-blue/20 outline-none" />
                        </div>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white p-8 rounded-2xl shadow-sm">
                    <h2 className="text-xl font-bold text-vision-navy mb-6 flex items-center gap-2"><CreditCard className="text-vision-blue"/> Payment Method</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { id: PaymentMethod.CARD, label: "Credit Card", icon: CreditCard },
                            { id: PaymentMethod.UPI, label: "UPI", icon: Wallet },
                            { id: PaymentMethod.COD, label: "Cash on Delivery", icon: Truck }
                        ].map((method) => (
                            <div
                                key={method.id}
                                onClick={() => setPaymentMethod(method.id)}
                                className={`cursor-pointer p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === method.id ? 'border-vision-blue bg-vision-light text-vision-blue' : 'border-gray-200 hover:border-vision-blue/50'}`}
                            >
                                <method.icon size={24} />
                                <span className="font-semibold text-sm">{method.label}</span>
                            </div>
                        ))}
                    </div>

                    {paymentMethod === PaymentMethod.CARD && (
                        <div className="mt-6 space-y-4 animate-fade-in">
                            {/* Note: Payment fields do not have 'name' attributes to prevent them from being sent to Formspree for security */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-vision-navy">Card Number</label>
                                <input placeholder="0000 0000 0000 0000" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-vision-navy">Expiry</label>
                                    <input placeholder="MM/YY" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-vision-navy">CVC</label>
                                    <input placeholder="123" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 outline-none" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </form>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                <h3 className="text-lg font-bold text-vision-navy mb-4">Order Summary</h3>
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item) => (
                        <div key={`${item.id}-${item.selectedPower}`} className="flex gap-3">
                            <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover bg-vision-light" />
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-vision-navy line-clamp-1">{item.name}</p>
                                <p className="text-xs text-vision-grey">{item.quantity} x ${item.price}</p>
                            </div>
                            <p className="text-sm font-bold text-vision-navy">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-100 text-sm">
                    <div className="flex justify-between text-vision-grey">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-vision-grey">
                        <span>Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-vision-navy font-bold text-lg pt-2">
                        <span>Total Payable</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </div>

                <button 
                    form="checkout-form" 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full mt-6 bg-vision-navy text-white py-4 rounded-xl font-bold hover:bg-vision-blue transition-colors shadow-lg hover:shadow-glow disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                    {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Pay Now'}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-vision-grey">
                    <CheckCircle size={14} className="text-green-500"/>
                    <span>SSL Secure Payment</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrderSuccess: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-vision-light px-6 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 animate-bounce">
                <CheckCircle size={40} />
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-vision-navy mb-4">Order Confirmed!</h1>
            <p className="text-vision-grey max-w-md mb-8">Thank you for choosing Visionique. Your order has been placed successfully. You will receive an email confirmation shortly.</p>
            <div className="bg-white p-6 rounded-2xl shadow-sm w-full max-w-sm mb-8">
                <p className="text-sm text-vision-grey mb-2">Estimated Delivery</p>
                <p className="text-lg font-bold text-vision-navy">3 - 5 Business Days</p>
            </div>
            <a href="/" className="px-8 py-3 bg-vision-navy text-white rounded-full font-semibold hover:bg-vision-blue transition-colors">Return Home</a>
        </div>
    )
}

export default Checkout;