import React from 'react';
import { Element } from './AtomicStructure';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface InfoPanelProps {
  element: Element;
}

export const InfoPanel = ({ element }: InfoPanelProps) => {
  const { name, symbol, atomicNumber, protons, neutrons, electrons, description } = element;

  return (
    <Card className="info-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-2"
            style={{
              borderColor: `hsl(var(--${element.color}))`,
              backgroundColor: `hsl(var(--${element.color}) / 0.2)`,
              color: `hsl(var(--${element.color}))`
            }}
          >
            {symbol}
          </div>
          <div>
            <div className="text-primary">{name}</div>
            <div className="text-sm text-muted-foreground font-normal">
              Atomic Number: {atomicNumber}
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Atomic Composition</h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-proton/10 border border-proton/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-proton"></div>
                <span className="text-sm font-medium">Protons</span>
              </div>
              <span className="text-sm font-bold text-proton">{protons}</span>
            </div>
            
            <div className="flex items-center justify-between p-2 rounded-lg bg-neutron/10 border border-neutron/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neutron"></div>
                <span className="text-sm font-medium">Neutrons</span>
              </div>
              <span className="text-sm font-bold text-neutron">{neutrons}</span>
            </div>
            
            <div className="flex items-center justify-between p-2 rounded-lg bg-electron/10 border border-electron/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-electron"></div>
                <span className="text-sm font-medium">Electrons</span>
              </div>
              <span className="text-sm font-bold text-electron">{electrons}</span>
            </div>
          </div>
          
          <div className="mt-4 p-3 rounded-lg bg-card border border-info-border">
            <div className="text-xs text-muted-foreground mb-1">Quick Facts</div>
            <div className="text-sm space-y-1">
              <div>Mass Number: {protons + neutrons}</div>
              <div>Charge: Neutral (0)</div>
              <div>Shell Structure: {electrons <= 2 ? '1' : electrons <= 10 ? '2,8' : '2,8,8'}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};