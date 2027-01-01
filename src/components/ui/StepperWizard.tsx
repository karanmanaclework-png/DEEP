import React from 'react';
import { motion } from 'framer-motion';
import { getIcon } from '../../config/icons';

interface StepperWizardProps {
  steps: string[];
  currentStep: number; // 0-indexed
}

/** Animated 5-step progress bar for the Problem Statement wizard. */
export function StepperWizard({ steps, currentStep }: StepperWizardProps) {
  const CheckIcon = getIcon('Check');

  return (
    <div className="flex items-center w-full">
      {steps.map((label, idx) => {
        const isComplete = idx < currentStep;
        const isActive = idx === currentStep;
        return (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: isComplete ? '#2563eb' : isActive ? '#2563eb' : '#e2e8f0',
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.25 }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              >
                {isComplete ? <CheckIcon className="w-4 h-4" /> : <span className={isActive ? 'text-white' : 'text-slate-500'}>{idx + 1}</span>}
              </motion.div>
              <span className={`text-[10px] font-medium text-center max-w-[80px] ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                {label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex-1 h-0.5 bg-slate-200 relative mx-1 -mt-5">
                <motion.div
                  className="absolute inset-0 bg-blue-600 origin-left"
                  initial={false}
                  animate={{ scaleX: idx < currentStep ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
