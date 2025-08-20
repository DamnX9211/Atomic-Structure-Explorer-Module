import React from 'react';
import { Element } from './AtomicStructure';

interface AtomViewerProps {
  element: Element;
  showOrbitalPaths: boolean;
  isAnimating: boolean;
}

export const AtomViewer = ({ element, showOrbitalPaths, isAnimating }: AtomViewerProps) => {
  const { protons, neutrons, electrons, symbol } = element;

  // Calculate electron shell distribution (simplified for Class 10)
  const getElectronShells = (electronCount: number) => {
    const shells = [];
    let remaining = electronCount;
    
    // First shell can hold 2 electrons
    if (remaining > 0) {
      shells.push(Math.min(2, remaining));
      remaining -= shells[0];
    }
    
    // Second shell can hold 8 electrons
    if (remaining > 0) {
      shells.push(Math.min(8, remaining));
      remaining -= shells[shells.length - 1];
    }
    
    // Third shell for demonstration
    if (remaining > 0) {
      shells.push(remaining);
    }
    
    return shells;
  };

  const electronShells = getElectronShells(electrons);

  // Generate particles for nucleus
  const nucleusParticles = [];
  
  // Add protons
  for (let i = 0; i < protons; i++) {
    nucleusParticles.push({ type: 'proton', id: `proton-${i}` });
  }
  
  // Add neutrons
  for (let i = 0; i < neutrons; i++) {
    nucleusParticles.push({ type: 'neutron', id: `neutron-${i}` });
  }

  return (
    <div className="atom-container w-full h-full relative">
      {/* Orbital Paths */}
      {showOrbitalPaths && electronShells.map((_, shellIndex) => {
        const radius = 80 + (shellIndex * 60);
        return (
          <div
            key={`orbital-${shellIndex}`}
            className={`orbital-path ${isAnimating ? 'active' : ''}`}
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}

      {/* Nucleus */}
      <div className="nucleus absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-16 h-16 rounded-full bg-nucleus/20 border-2 border-nucleus flex items-center justify-center">
          <div className="grid grid-cols-2 gap-1 items-center justify-center">
            {nucleusParticles.slice(0, 4).map((particle, index) => (
              <div
                key={particle.id}
                className={particle.type}
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              />
            ))}
          </div>
          
          {/* Element Symbol */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
            <span className="text-2xl font-bold text-primary">{symbol}</span>
          </div>
        </div>
      </div>

      {/* Electrons */}
      {electronShells.map((electronCount, shellIndex) => {
        const radius = 80 + (shellIndex * 60);
        const electrons = [];
        
        for (let i = 0; i < electronCount; i++) {
          const angle = (360 / electronCount) * i;
          const animationClass = isAnimating 
            ? shellIndex === 0 
              ? 'animate-orbit-fast' 
              : shellIndex === 1 
                ? 'animate-orbit-medium' 
                : 'animate-orbit-slow'
            : '';
          
          electrons.push(
            <div
              key={`electron-${shellIndex}-${i}`}
              className={`absolute top-1/2 left-1/2 ${animationClass}`}
              style={{
                transformOrigin: '0 0',
                transform: `rotate(${angle}deg)`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              <div
                className="electron"
                style={{
                  transform: `translateX(${radius}px) translateY(-50%)`,
                }}
              />
            </div>
          );
        }
        
        return electrons;
      })}

      {/* Atom Information Overlay */}
      <div className="absolute top-4 right-4 bg-card/80 backdrop-blur rounded-lg p-3">
        <div className="text-sm space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-proton"></div>
            <span>Protons: {protons}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neutron"></div>
            <span>Neutrons: {neutrons}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-electron"></div>
            <span>Electrons: {electrons}</span>
          </div>
        </div>
      </div>
    </div>
  );
};