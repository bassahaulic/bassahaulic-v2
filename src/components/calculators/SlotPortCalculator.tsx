import React, { useState, useEffect } from 'react';

const SlotPortCalculator = () => {
    const [dim, setDim] = useState({ h: 14, w: 24, d: 18 });
    const [thickness, setThickness] = useState(0.75);
    const [port, setPort] = useState({ h: 12.5, w: 2, l: 20 });
    const [subDisp, setSubDisp] = useState(0.15);

    const [results, setResults] = useState({
        grossVol: 0,
        netVol: 0,
        tuning: 0,
        portArea: 0,
        portDisp: 0
    });

    useEffect(() => {
        const intH = dim.h - (2 * thickness);
        const intW = dim.w - (2 * thickness);
        const intD = dim.d - (2 * thickness);
        const grossFt3 = (intH * intW * intD) / 1728;
        const Av = port.h * port.w;
        const portDispFt3 = (Av * port.l + (port.l * port.h * thickness)) / 1728;
        const netFt3 = grossFt3 - portDispFt3 - subDisp;
        let fb = (netFt3 > 0 && port.l > 0) ? 13504 * Math.sqrt(Av / (netFt3 * port.l)) : 0;

        setResults({
            grossVol: parseFloat(grossFt3.toFixed(2)),
            netVol: parseFloat(netFt3.toFixed(2)),
            tuning: parseFloat(fb.toFixed(1)),
            portArea: parseFloat(Av.toFixed(2)),
            portDisp: parseFloat(portDispFt3.toFixed(2))
        });
    }, [dim, thickness, port, subDisp]);

    const cuts = [
        { name: "Top & Bottom", qty: 2, w: dim.w, h: dim.d },
        { name: "Front & Back", qty: 2, w: dim.w, h: (dim.h - 2 * thickness) },
        { name: "Sides", qty: 2, w: (dim.d - 2 * thickness), h: (dim.h - 2 * thickness) },
        { name: "Port Wall", qty: 1, w: (port.l), h: port.h },
    ];

    return (
        <div className="card max-w-5xl mx-auto">
            <h2 className="text-3xl mb-8 border-b border-gray-800 pb-4 uppercase tracking-widest">
                Slot Port Box Calculator
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h3 className="text-sm text-gray-400 uppercase mb-4 tracking-tighter">External Dimensions</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <InputGroup label="Height" value={dim.h} onChange={v => setDim({...dim, h: Number(v)})} />
                            <InputGroup label="Width" value={dim.w} onChange={v => setDim({...dim, w: Number(v)})} />
                            <InputGroup label="Depth" value={dim.d} onChange={v => setDim({...dim, d: Number(v)})} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <InputGroup label="Wood Thickness" value={thickness} step={0.125} onChange={v => setThickness(Number(v))} />
                        <InputGroup label="Sub Displacement" value={subDisp} step={0.01} onChange={v => setSubDisp(Number(v))} />
                    </div>

                    <div>
                        <h3 className="text-sm text-gray-400 uppercase mb-4 tracking-tighter">Port Dimensions</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <InputGroup label="Port H" value={port.h} onChange={v => setPort({...port, h: Number(v)})} />
                            <InputGroup label="Port W" value={port.w} onChange={v => setPort({...port, w: Number(v)})} />
                            <InputGroup label="Port L" value={port.l} onChange={v => setPort({...port, l: Number(v)})} />
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-black/40 border border-blue-500/30 p-8 rounded-lg text-center">
                        <div className="text-xs text-gray-500 uppercase font-display tracking-widest">Tuning Frequency</div>
                        <div className="text-6xl font-display text-blue-400 mt-2">{results.tuning} Hz</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <ResultBox label="Net Volume" value={results.netVol} unit="ft³" />
                        <ResultBox label="Port Area" value={results.portArea} unit="in²" />
                    </div>

                    <div className="overflow-hidden rounded-lg border border-gray-800">
                        <table className="w-full text-sm">
                            <thead>
                                <tr>
                                    <th>Panel</th>
                                    <th>Qty</th>
                                    <th>Dimensions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cuts.map((cut, i) => (
                                    <tr key={i}>
                                        <td>{cut.name}</td>
                                        <td>{cut.qty}</td>
                                        <td>{cut.w.toFixed(2)}" x {cut.h.toFixed(2)}"</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InputGroup = ({ label, value, onChange, step = 0.125 }: any) => (
    <div>
        <label className="block text-[10px] uppercase text-gray-500 mb-1">{label}</label>
        <input 
            type="number" 
            step={step}
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full"
        />
    </div>
);

const ResultBox = ({ label, value, unit }: any) => (
    <div className="bg-black/20 p-4 border-l-2 border-blue-500">
        <div className="text-[10px] text-gray-500 uppercase">{label}</div>
        <div className="text-xl font-display mt-1">{value} <span className="text-xs text-gray-600">{unit}</span></div>
    </div>
);

export default SlotPortCalculator;