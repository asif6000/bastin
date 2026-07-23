import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TimeSlotPicker } from '@/components/shared/TimeSlotPicker';
import { AddressForm } from '@/components/shared/AddressForm';
import { PriceCalculator } from '@/components/shared/PriceCalculator';
import { toast } from 'sonner';
import { Calendar, Clock, MapPin, CreditCard, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import type { ServiceAddOn } from '@/types';

const steps = [
  { id: 1, title: 'Date', icon: Calendar },
  { id: 2, title: 'Time', icon: Clock },
  { id: 3, title: 'Address', icon: MapPin },
  { id: 4, title: 'Review', icon: CreditCard },
];

const timeSlots = [
  { time: '09:00', available: true },
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '14:00', available: true },
  { time: '15:00', available: true },
  { time: '16:00', available: true },
  { time: '17:00', available: false },
];

export default function BookingPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [address, setAddress] = useState<{ address_line: string } | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const addOns: ServiceAddOn[] = [];

  const getDates = () => {
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const handleNext = () => {
    if (step === 1 && !selectedDate) { toast.error('Please select a date'); return; }
    if (step === 2 && !selectedTime) { toast.error('Please select a time slot'); return; }
    if (step === 3 && !address) { toast.error('Please enter your address'); return; }
    if (step < 4) { setStep((s) => s + 1); }
    else {
      setIsProcessing(true);
      setTimeout(() => {
        navigate(`/checkout/${serviceId}?date=${selectedDate}&time=${selectedTime}`);
      }, 300);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
    else navigate(-1);
  };

  const canProceed = useMemo(() => {
    if (step === 1) return !!selectedDate;
    if (step === 2) return !!selectedTime;
    if (step === 3) return !!address;
    return true;
  }, [step, selectedDate, selectedTime, address]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <motion.div
                  animate={step > s.id ? { scale: [1, 1.2, 1] } : {}}
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-bold transition-all ${
                    step > s.id
                      ? 'bg-success text-white'
                      : step === s.id
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-400'
                  }`}
                >
                  {step > s.id ? <CheckCircle className="h-5 w-5" /> : s.id}
                </motion.div>
                <span className={`text-xs mt-1.5 hidden sm:block font-medium ${
                  step >= s.id ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-400'
                }`}>
                  {s.title}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-10 sm:w-20 mx-2 rounded transition-colors ${
                  step > s.id ? 'bg-success' : 'bg-secondary-200 dark:bg-secondary-700'
                }`} />
              )}
            </div>
          ))}
        </div>

        <Card className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Date */}
            {step === 1 && (
              <motion.div
                key="date"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <h2 className="text-lg font-bold text-secondary-900 dark:text-white mb-1">Select Date</h2>
                <p className="text-sm text-secondary-400 mb-4">Choose your preferred service date</p>
                <div className="grid grid-cols-7 gap-2">
                  {getDates().map((d) => {
                    const dateStr = d.toISOString().split('T')[0];
                    const isSelected = selectedDate === dateStr;
                    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = d.getDate();
                    const isToday = dateStr === new Date().toISOString().split('T')[0];
                    return (
                      <motion.button
                        key={dateStr}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`p-3 rounded-xl text-center transition-all ${
                          isSelected
                            ? 'bg-primary-600 text-white shadow-sm'
                            : 'bg-secondary-50 dark:bg-secondary-800 hover:bg-primary-50 dark:hover:bg-primary-500/10 text-secondary-700 dark:text-secondary-300'
                        }`}
                      >
                        <p className="text-xs font-medium opacity-70">{dayName}</p>
                        <p className="text-lg font-bold">{dayNum}</p>
                        {isToday && <p className="text-[10px] font-medium opacity-60">Today</p>}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Time */}
            {step === 2 && (
              <motion.div
                key="time"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <h2 className="text-lg font-bold text-secondary-900 dark:text-white mb-1">Choose Time Slot</h2>
                <p className="text-sm text-secondary-400 mb-4">Available slots for {selectedDate}</p>
                <TimeSlotPicker
                  value={selectedTime}
                  onChange={setSelectedTime}
                  slots={timeSlots}
                />
              </motion.div>
            )}

            {/* Step 3: Address */}
            {step === 3 && (
              <motion.div
                key="address"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <h2 className="text-lg font-bold text-secondary-900 dark:text-white mb-1">Service Address</h2>
                <p className="text-sm text-secondary-400 mb-4">Where should we provide the service?</p>
                <AddressForm
                  onSubmit={(data) => { setAddress(data); toast.success('Address saved!'); setStep(4); }}
                  defaultValues={address || undefined}
                />
              </motion.div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <h2 className="text-lg font-bold text-secondary-900 dark:text-white mb-1">Review & Book</h2>
                <p className="text-sm text-secondary-400 mb-6">Please confirm your booking details</p>
                <div className="rounded-2xl bg-secondary-50 dark:bg-secondary-800/50 p-5 space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary-500">Service</span>
                    <span className="text-sm font-semibold text-secondary-900 dark:text-white">AC Installation</span>
                  </div>
                  <div className="h-px bg-secondary-200 dark:bg-secondary-700" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary-500">Date</span>
                    <span className="text-sm font-semibold text-secondary-900 dark:text-white">{selectedDate}</span>
                  </div>
                  <div className="h-px bg-secondary-200 dark:bg-secondary-700" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary-500">Time</span>
                    <span className="text-sm font-semibold text-secondary-900 dark:text-white">{selectedTime}</span>
                  </div>
                  {address && (
                    <>
                      <div className="h-px bg-secondary-200 dark:bg-secondary-700" />
                      <div className="flex items-start justify-between">
                        <span className="text-sm text-secondary-500">Address</span>
                        <span className="text-sm font-semibold text-secondary-900 dark:text-white text-right max-w-[250px]">
                          {address.address_line}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <PriceCalculator
                  basePrice={1499}
                  discountedPrice={999}
                  taxRate={0.05}
                  addOns={addOns}
                  selectedAddOns={selectedAddOns}
                  onToggleAddOn={(id) => {
                    setSelectedAddOns((prev) =>
                      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                    );
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-secondary-100 dark:border-dark-border">
            <motion.div whileHover={{ x: -2 }} whileTap={{ scale: 0.98 }}>
              <Button variant="outline" onClick={handleBack} size="sm">
                <ChevronLeft className="h-4 w-4 mr-1.5" />
                Back
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleNext}
                disabled={!canProceed || isProcessing}
                loading={isProcessing}
                size="md"
              >
                {step === 4 ? 'Proceed to Payment' : 'Next'}
                <ChevronRight className="h-4 w-4 ml-1.5" />
              </Button>
            </motion.div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
