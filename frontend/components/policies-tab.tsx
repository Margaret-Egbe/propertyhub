
import { Check, X, Clock, AlertCircle, Shield, DollarSign } from "lucide-react";
import { Property } from '@/types';

interface PoliciesTabProps {
  property: Property;
}

export default function PoliciesTab({ property }: PoliciesTabProps) {
   console.log('Property in PoliciesTab:', property);
  console.log('Policies data:', property.policies);
  if (!property.policies) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No policies available for this property.
      </div>
    );
  }

  const { policies } = property;

  return (
    <div className="space-y-8">
      {/* Check-in/Check-out */}
      <div className="glass rounded-2xl p-6 shadow-luxury">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="text-primary" size={24} />
          <h3 className="text-xl font-bold">Check-in & Check-out</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-foreground mb-2">Check-in</h4>
            <p className="text-muted-foreground">{policies.checkIn}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Early check-in may be available upon request
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Check-out</h4>
            <p className="text-muted-foreground">{policies.checkOut}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Late check-out subject to availability and additional fee
            </p>
          </div>
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="glass rounded-2xl p-6 shadow-luxury">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="text-primary" size={24} />
          <h3 className="text-xl font-bold">Cancellation Policy</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          {policies.cancellation}
        </p>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            💡 <strong>Travel insurance recommended:</strong> We highly recommend 
            purchasing travel insurance to protect your trip in case of unexpected events.
          </p>
        </div>
      </div>

      {/* House Rules */}
      <div className="glass rounded-2xl p-6 shadow-luxury">
        <div className="flex items-center gap-3 mb-4">
          <Check className="text-primary" size={24} />
          <h3 className="text-xl font-bold">House Rules</h3>
        </div>
        <div className="grid gap-3">
          {policies.houseRules.map((rule, index) => (
            <div key={index} className="flex items-start gap-3">
              {rule.startsWith('No ') ? (
                <X size={18} className="text-red-500 mt-0.5 shrink-0" />
              ) : (
                <Check size={18} className="text-green-500 mt-0.5 shrink-0" />
              )}
              <span className="text-foreground/80">{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Fees */}
      {policies.additionalFees && policies.additionalFees.length > 0 && (
        <div className="glass rounded-2xl p-6 shadow-luxury">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="text-primary" size={24} />
            <h3 className="text-xl font-bold">Additional Fees</h3>
          </div>
          <div className="space-y-3">
            {policies.additionalFees.map((fee, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                <div>
                  <p className="font-medium text-foreground">{fee.name}</p>
                  <p className="text-sm text-muted-foreground">{fee.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${fee.amount}</p>
                  <p className="text-xs text-muted-foreground">
                    {fee.name === 'Security Deposit' ? 'Refundable' : 'Non-refundable'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Safety Features */}
      <div className="glass rounded-2xl p-6 shadow-luxury">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="text-primary" size={24} />
          <h3 className="text-xl font-bold">Safety & Security</h3>
        </div>
        <div className="grid gap-3">
          {policies.safety.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check size={18} className="text-green-500 mt-0.5 shrink-0" />
              <span className="text-foreground/80">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Accessibility */}
      {policies.accessibility && policies.accessibility.length > 0 && (
        <div className="glass rounded-2xl p-6 shadow-luxury">
          <h3 className="text-xl font-bold mb-4">Accessibility Features</h3>
          <div className="grid gap-3">
            {policies.accessibility.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-foreground/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Important Notes */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-amber-800 mb-3">Important Notes</h3>
        <ul className="space-y-2 text-amber-700 text-sm">
          <li>• Guests must be 25 years or older to book</li>
          <li>• Valid government ID required at check-in</li>
          <li>• The person booking must be present during check-in</li>
          <li>• Unregistered guests are not permitted</li>
          <li>• Any damages must be reported immediately</li>
          <li>• Lost keys may incur a $50 replacement fee</li>
        </ul>
      </div>
    </div>
  );
}