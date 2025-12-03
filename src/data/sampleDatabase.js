// Lightweight sample data used as a fallback when no CSV is provided for a brand.
// Format matches the parsed CSV shape.
export const sampleDatabase = {
  acura: [
    {
      name: 'Integra',
      from: 1985,
      to: 2024,
      type: 'Sport compact',
      size: 'small car',
      colors: ['#d7dce1', '#0c0e13', '#e7c447', '#1e4c7a'],
      upgrades: {
        engines: ['1.8L I4', '2.0L I4 Turbo'],
        transmissions: ['5/6-speed manual', 'CVT'],
        features: ['Type S', 'A-Spec', 'ELS Studio audio'],
      },
    },
    {
      name: 'MDX',
      from: 2001,
      to: 2024,
      type: 'Midsize SUV',
      size: 'midsize suv',
      colors: ['#d8dbde', '#0f1218', '#2c4f73', '#7c6a4a'],
      upgrades: {
        engines: ['3.5L V6', '3.0L V6 Hybrid (Sport Hybrid)'],
        transmissions: ['5/6/9/10-speed automatic'],
        features: ['SH-AWD', 'Advance trim', 'Type S performance'],
      },
    },
  ],
  audi: [
    {
      name: 'A4',
      from: 1994,
      to: 2024,
      type: 'Luxury sedan',
      size: 'sedan',
      colors: ['#d9dde1', '#0f1115', '#1f4c7a', '#7a1c1c'],
      upgrades: {
        engines: ['2.0L turbo I4', 'S4 3.0T V6'],
        transmissions: ['6-speed manual (early)', '7/8-speed automatic'],
        features: ['quattro AWD', 'S line', 'Virtual cockpit'],
      },
    },
    {
      name: 'Q5',
      from: 2008,
      to: 2024,
      type: 'Compact SUV',
      size: 'compact suv',
      colors: ['#dfe3e6', '#0e1116', '#1e5d75', '#7a5c3a'],
      upgrades: {
        engines: ['2.0L turbo I4', 'Plug-in hybrid', 'SQ5 3.0T V6'],
        transmissions: ['7-speed dual-clutch', '8-speed automatic'],
        features: ['quattro AWD', 'Black Optic', 'Air suspension (SQ5)'],
      },
    },
  ],
  bentley: [
    {
      name: 'Continental GT',
      from: 2003,
      to: 2024,
      type: 'Grand tourer',
      size: 'grand tourer',
      colors: ['#d5d3cf', '#0b0c0e', '#143b2a', '#5a1b1b', '#d4af37'],
      upgrades: {
        engines: ['4.0L twin-turbo V8', '6.0L W12'],
        transmissions: ['8-speed dual-clutch'],
        features: ['Mulliner spec', 'Blackline pack', 'Air ride comfort'],
      },
    },
  ],
  bmw: [
    {
      name: '3 Series',
      from: 1975,
      to: 2024,
      type: 'Sports sedan',
      size: 'sedan',
      colors: ['#d9dfe6', '#0f0f13', '#1f4f9c', '#a5151a'],
      upgrades: {
        engines: ['I4/I6 gas', 'Plug-in hybrid', 'Diesel (global)'],
        transmissions: ['Manual (early gens)', '8-speed automatic'],
        features: ['xDrive AWD', 'M Sport', 'M3 performance trim'],
      },
    },
  ],
  chevrolet: [
    {
      name: 'Camaro',
      from: 1966,
      to: 2024,
      type: 'Muscle car',
      size: 'muscle car',
      colors: ['#f0eae4', '#0f1419', '#e63946', '#1f4f73'],
      upgrades: {
        engines: ['2.0L turbo I4', '3.6L V6', '6.2L V8', '6.2L Supercharged V8 (ZL1)'],
        transmissions: ['6-speed manual', '8/10-speed automatic'],
        features: ['1LE track pack', 'RS appearance', 'Magnetic ride', 'Brembo brakes'],
      },
    },
  ],
  dodge: [
    {
      name: 'Charger',
      from: 2005,
      to: 2023,
      type: 'Full-size sedan',
      size: 'muscle car',
      colors: ['#d9d8d6', '#111012', '#bf1f2f', '#1a3c5a', '#f9b233'],
      upgrades: {
        engines: [
          '3.6L V6',
          '5.7L HEMI V8',
          '6.4L HEMI V8',
          '6.2L Supercharged V8 (Hellcat)',
        ],
        transmissions: ['5/8-speed automatic'],
        features: ['Widebody', 'SRT Brembos', 'Adaptive damping', 'AWD (V6)'],
      },
    },
  ],
  ford: [
    {
      name: 'Mustang',
      from: 1964,
      to: 2024,
      type: 'Sports coupe',
      size: 'muscle car',
      colors: ['#d4d6da', '#0f1014', '#c62828', '#1e4b7a'],
      upgrades: {
        engines: ['2.3L EcoBoost I4', '5.0L V8', 'Supercharged V8 (GT500)'],
        transmissions: ['6-speed manual', '10-speed automatic', '7-speed DCT (GT500)'],
        features: ['Performance Pack', 'MagneRide', 'Dark Horse trim'],
      },
    },
  ],
  honda: [
    {
      name: 'Civic',
      from: 1972,
      to: 2024,
      type: 'Compact car',
      size: 'small car',
      colors: ['#d7dce1', '#0f1116', '#2b5075', '#a11c1c'],
      upgrades: {
        engines: ['2.0L I4', '1.5L turbo I4', '2.0L turbo I4 (Type R)'],
        transmissions: ['6-speed manual', 'CVT'],
        features: ['Si', 'Type R', 'Honda Sensing'],
      },
    },
  ],
  lexus: [
    {
      name: 'RX',
      from: 1998,
      to: 2024,
      type: 'Luxury crossover',
      size: 'crossover',
      colors: ['#e2e4e8', '#0e1115', '#1f4f7a', '#6c5234'],
      upgrades: {
        engines: ['2.4L Turbo', 'Hybrid', 'Plug-in hybrid'],
        transmissions: ['8-speed automatic', 'E-CVT (hybrids)'],
        features: ['F Sport', 'Mark Levinson audio', 'AWD'],
      },
    },
  ],
  mazda: [
    {
      name: 'CX-5',
      from: 2012,
      to: 2024,
      type: 'Compact SUV',
      size: 'compact suv',
      colors: ['#e6e8eb', '#0f0f13', '#1f4f7a', '#b0171f'],
      upgrades: {
        engines: ['2.5L I4', '2.5L Turbo I4'],
        transmissions: ['6-speed automatic'],
        features: ['Turbo', 'i-Activ AWD', 'Signature trim'],
      },
    },
  ],
  mercedes: [
    {
      name: 'C-Class',
      from: 1993,
      to: 2024,
      type: 'Luxury sedan',
      size: 'sedan',
      colors: ['#d9dde2', '#0e1014', '#1f4f73', '#7a1c1c'],
      upgrades: {
        engines: ['I4 mild hybrid', 'AMG C43/C63'],
        transmissions: ['7/9-speed automatic'],
        features: ['4MATIC AWD', 'AMG styling', 'MBUX'],
      },
    },
  ],
  toyota: [
    {
      name: 'Camry',
      from: 1982,
      to: 2024,
      type: 'Midsize sedan',
      size: 'sedan',
      colors: ['#d9d9db', '#0f1014', '#25405d', '#8b1a1a'],
      upgrades: {
        engines: ['2.5L I4', '3.5L V6', '2.5L Hybrid'],
        transmissions: ['6/8-speed automatic', 'E-CVT (hybrid)'],
        features: ['TRD trim', 'AWD (I4)', 'Safety Sense'],
      },
    },
  ],
  volkswagen: [
    {
      name: 'Golf',
      from: 1974,
      to: 2024,
      type: 'Hatchback',
      size: 'hatchback',
      colors: ['#d7dbe0', '#0d0f13', '#1e4b7a', '#7b1c1c'],
      upgrades: {
        engines: ['1.5L I4', 'GTI 2.0L turbo', 'R 2.0L AWD'],
        transmissions: ['6-speed manual', '7-speed DSG'],
        features: ['GTI', 'R AWD', 'IQ.Drive'],
      },
    },
  ],
}
