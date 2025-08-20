import React, { useState } from 'react';
import { AtomViewer } from './AtomViewer';
import { ElementSelector } from './ElementSelector';
import { InfoPanel } from './InfoPanel';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  protons: number;
  neutrons: number;
  electrons: number;
  description: string;
  color: string;
}

const elements: Element[] = [
  {
    symbol: 'H',
    name: 'Hydrogen',
    atomicNumber: 1,
    protons: 1,
    neutrons: 0,
    electrons: 1,
    description: 'The simplest atom with one proton and one electron. Forms the foundation of atomic theory.',
    color: 'electron'
  },
  {
    symbol: 'He',
    name: 'Helium',
    atomicNumber: 2,
    protons: 2,
    neutrons: 2,
    electrons: 2,
    description: 'Noble gas with complete first electron shell. Very stable and unreactive.',
    color: 'accent'
  },
  {
    symbol: 'Li',
    name: 'Lithium',
    atomicNumber: 3,
    protons: 3,
    neutrons: 4,
    electrons: 3,
    description: 'Alkali metal with electrons in two shells. Highly reactive and lightweight.',
    color: 'proton'
  },
  {
    symbol: 'C',
    name: 'Carbon',
    atomicNumber: 6,
    protons: 6,
    neutrons: 6,
    electrons: 6,
    description: 'Essential for life, forms four bonds. Basis of organic chemistry.',
    color: 'neutron'
  },
  {
    symbol: 'O',
    name: 'Oxygen',
    atomicNumber: 8,
    protons: 8,
    neutrons: 8,
    electrons: 8,
    description: 'Highly electronegative element essential for respiration and combustion.',
    color: 'primary'
  }
];

export const AtomicStructure = () => {
  const [selectedElement, setSelectedElement] = useState<Element>(elements[0]);
  const [showOrbitalPaths, setShowOrbitalPaths] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Atomic Structure Explorer
            </CardTitle>
            <p className="text-muted-foreground text-lg mt-2">
              Discover the building blocks of matter through interactive 3D visualizations
            </p>
          </CardHeader>
        </Card>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={showOrbitalPaths ? "default" : "outline"}
            onClick={() => setShowOrbitalPaths(!showOrbitalPaths)}
            className="bg-primary/20 border-primary hover:bg-primary/30"
          >
            {showOrbitalPaths ? 'Hide' : 'Show'} Orbital Paths
          </Button>
          <Button
            variant={isAnimating ? "default" : "outline"}
            onClick={() => setIsAnimating(!isAnimating)}
            className="bg-accent/20 border-accent hover:bg-accent/30"
          >
            {isAnimating ? 'Pause' : 'Play'} Animation
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Element Selector */}
          <div className="lg:col-span-1">
            <ElementSelector
              elements={elements}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
            />
            <div className="mt-6">
              <InfoPanel element={selectedElement} />
            </div>
          </div>

          {/* Atom Viewer */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex items-center justify-center">
              <CardContent className="w-full h-full p-0">
                <AtomViewer
                  element={selectedElement}
                  showOrbitalPaths={showOrbitalPaths}
                  isAnimating={isAnimating}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Educational Content */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="info-card">
            <CardHeader>
              <CardTitle className="text-proton-glow">Protons</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Positively charged particles in the nucleus. Determine the element's identity and atomic number.
              </p>
            </CardContent>
          </Card>

          <Card className="info-card">
            <CardHeader>
              <CardTitle className="text-electron-glow">Electrons</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Negatively charged particles orbiting the nucleus. Responsible for chemical bonding and reactivity.
              </p>
            </CardContent>
          </Card>

          <Card className="info-card">
            <CardHeader>
              <CardTitle className="text-neutron-glow">Neutrons</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Neutral particles in the nucleus. Add mass and stability to the atom.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};