import { NextResponse } from 'next/server'

const contentDatabase = {
  'renewable-energy': [
    {
      hook: "Solar is now cheaper than coal in most countries",
      content: "New research shows solar photovoltaic costs have dropped 89% since 2010. The levelized cost of electricity from utility-scale solar is now $40-50/MWh compared to coal at $60-140/MWh. This makes renewable energy not just sustainable, but economically superior.",
      sources: ["Bloomberg NEF Energy Outlook 2024", "IRENA Renewable Power Generation Costs"],
      image: "solar-energy"
    },
    {
      hook: "Wind turbines can power 1,500 homes with a single rotation",
      content: "Modern offshore wind turbines generate 12-15 MW per unit. One rotation of their massive blades can power an average home for 2 days. With 20,000+ rotations daily, a single turbine generates enough electricity for 1,500 households annually.",
      sources: ["Global Wind Energy Council Report 2024"],
      image: "wind-turbine"
    },
    {
      hook: "Green hydrogen could replace fossil fuels by 2040",
      content: "Electrolyzers powered by renewable energy can produce green hydrogen at scale. Cost projections show $1-2/kg by 2030, making it competitive with natural gas. Industries like shipping, aviation, and steel manufacturing are already piloting hydrogen solutions.",
      sources: ["Hydrogen Council Pathway to 2050", "IEA Net Zero Roadmap"],
      image: "hydrogen"
    }
  ],
  'circular-economy': [
    {
      hook: "The circular economy could generate $4.5 trillion by 2030",
      content: "Linear 'take-make-waste' models waste 95% of material value. Circular design—keeping products in use through repair, refurbishment, and recycling—creates new business models. Companies like Patagonia and Philips are already profiting from product-as-service models.",
      sources: ["Ellen MacArthur Foundation Report 2024", "Accenture Circular Economy Analysis"],
      image: "circular-economy"
    },
    {
      hook: "Fashion waste: 92 million tons dumped yearly",
      content: "Fast fashion produces clothes worn just 7 times on average before disposal. Circular fashion brands use organic materials, offer repair services, and buy-back programs. Rental platforms reduce consumption by 80% compared to traditional ownership.",
      sources: ["UN Environment Programme Fashion Report"],
      image: "sustainable-fashion"
    },
    {
      hook: "Plastic bottles can be infinitely recycled now",
      content: "Chemical recycling breaks plastics to molecular level, removing contaminants that limit mechanical recycling to 2-3 cycles. Companies like Eastman and Loop Industries have proven technology that turns waste into virgin-quality material repeatedly.",
      sources: ["Chemical Recycling Europe 2024"],
      image: "plastic-recycling"
    }
  ],
  'green-tech': [
    {
      hook: "AI reduces building energy use by 40%",
      content: "Machine learning algorithms optimize HVAC, lighting, and occupancy patterns in real-time. Google's DeepMind reduced datacenter cooling costs by 30%. Smart buildings using AI predict and prevent energy waste before it happens.",
      sources: ["MIT Energy Initiative 2024", "DeepMind Applied AI"],
      image: "smart-building"
    },
    {
      hook: "Lab-grown meat uses 95% less land than beef",
      content: "Cellular agriculture produces meat from cells without raising animals. It uses 78% less water, generates 96% fewer emissions, and needs 95% less land. Companies like Upside Foods received FDA approval, with products reaching stores by 2025.",
      sources: ["Good Food Institute Impact Report", "Nature Food Journal"],
      image: "cultured-meat"
    },
    {
      hook: "Vertical farms use 1% of water traditional farms need",
      content: "Indoor agriculture with LED lighting and hydroponics grows food 365 days a year using 99% less water and zero pesticides. Yields are 100x higher per acre. Farms operate in cities, eliminating transportation emissions and ensuring fresh produce year-round.",
      sources: ["Vertical Farming World Report 2024"],
      image: "vertical-farm"
    }
  ],
  'climate-action': [
    {
      hook: "Planting 1 trillion trees could capture 205 gigatons of CO2",
      content: "The Trillion Trees Initiative shows reforestation is one of the cheapest climate solutions. Each tree absorbs 22kg of CO2 annually. Strategic planting in degraded lands doesn't compete with agriculture and creates biodiversity corridors.",
      sources: ["Crowther Lab ETH Zurich", "UNEP Trillion Trees Report"],
      image: "reforestation"
    },
    {
      hook: "Ocean restoration can capture carbon 10x faster than forests",
      content: "Seagrass meadows, mangroves, and salt marshes capture CO2 40x faster per area than tropical rainforests. 'Blue carbon' ecosystems store carbon for millennia and protect coastlines from storms. Restoration projects show 80% success rates.",
      sources: ["Ocean Conservancy Blue Carbon Report", "Nature Climate Change"],
      image: "ocean-ecosystem"
    },
    {
      hook: "Direct air capture facilities can remove CO2 permanently",
      content: "Industrial-scale machines filter CO2 from air and store it underground in mineralized form. Climeworks' Orca plant removes 4,000 tons annually. Costs are dropping from $600 to $100/ton, making it viable for carbon neutrality goals.",
      sources: ["Climeworks Technology Review", "IEA Carbon Capture Report"],
      image: "carbon-capture"
    }
  ],
  'sustainable-cities': [
    {
      hook: "Copenhagen aims for carbon neutrality by 2025",
      content: "The Danish capital uses wind power for 60% of electricity, has 380km of bike lanes (62% of residents cycle daily), and converts waste to district heating. Green roofs cover 30% of buildings, reducing urban heat by 5°C and managing stormwater.",
      sources: ["Copenhagen Carbon Neutrality Plan 2024"],
      image: "copenhagen-bikes"
    },
    {
      hook: "Singapore grows 30% of its food on rooftops and vertical farms",
      content: "The city-state's '30 by 30' goal uses every available space for agriculture. Sky greens, parking garage farms, and HDB rooftop gardens produce vegetables, eggs, and fish. Technology includes aquaponics and automated climate control.",
      sources: ["Singapore Food Agency Report 2024"],
      image: "singapore-farm"
    },
    {
      hook: "Electric buses cut city emissions by 30%",
      content: "Shenzhen converted all 16,000 buses to electric, eliminating 440,000 tons of CO2 annually. Total cost of ownership is 30% lower than diesel due to fuel and maintenance savings. Air quality improved measurably with PM2.5 down 20%.",
      sources: ["C40 Cities Electric Bus Report"],
      image: "electric-bus"
    }
  ],
  'clean-water': [
    {
      hook: "Atmospheric water generators create water from air",
      content: "Solar-powered devices extract moisture from humidity even in deserts. Systems produce 20-5,000 liters daily depending on size. Israeli company Watergen deploys units in water-scarce regions, providing clean drinking water without infrastructure.",
      sources: ["Watergen Technology Review", "UNESCO Water Report 2024"],
      image: "water-from-air"
    },
    {
      hook: "Graphene filters make seawater drinkable instantly",
      content: "New graphene oxide membranes are 1 atom thick with precise pores that block salt but allow water molecules. They're 100x more efficient than reverse osmosis, require less energy, and can be manufactured cheaply. Pilot plants show 99% salt rejection.",
      sources: ["MIT Graphene Research 2024", "Nature Nanotechnology"],
      image: "graphene-filter"
    },
    {
      hook: "Biofilm reactors treat wastewater using bacteria",
      content: "Microbial communities consume pollutants, turning sewage into clean water naturally. Systems use 90% less energy than traditional treatment and produce biogas as byproduct. Scalable from household to municipal level with minimal maintenance.",
      sources: ["Water Research Foundation Report"],
      image: "biofilm-reactor"
    }
  ],
  'zero-waste': [
    {
      hook: "San Francisco diverts 80% of waste from landfills",
      content: "Mandatory composting and recycling programs, pay-as-you-throw pricing, and reuse facilities keep trash out of dumps. The city aims for zero waste by 2030. Programs create 10,000 green jobs and save $100M annually in disposal costs.",
      sources: ["SF Environment Zero Waste Report 2024"],
      image: "composting"
    },
    {
      hook: "Edible packaging could eliminate plastic waste",
      content: "Seaweed-based films, mushroom containers, and milk protein wraps decompose in weeks or can be eaten. Notpla creates sachets from seaweed that dissolve in hot water. Ecovative grows packaging from mycelium in 7 days that's compostable at home.",
      sources: ["Sustainable Packaging Coalition Report"],
      image: "edible-packaging"
    },
    {
      hook: "Chemical recycling turns any plastic back to oil",
      content: "Pyrolysis heats plastic waste without oxygen, breaking it into synthetic crude oil that makes virgin plastic. It handles mixed, contaminated plastics that can't be mechanically recycled. Plants process 100,000 tons annually with 95% conversion efficiency.",
      sources: ["Plastic Energy Technology Report", "Chemical Recycling Europe"],
      image: "pyrolysis"
    }
  ]
}

const imageMapping: Record<string, string> = {
  'solar-energy': 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop',
  'wind-turbine': 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=600&fit=crop',
  'hydrogen': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop',
  'circular-economy': 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop',
  'sustainable-fashion': 'https://images.unsplash.com/photo-1558769132-cb1aea3c3e55?w=800&h=600&fit=crop',
  'plastic-recycling': 'https://images.unsplash.com/photo-1528323273322-d81458248d40?w=800&h=600&fit=crop',
  'smart-building': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  'cultured-meat': 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&h=600&fit=crop',
  'vertical-farm': 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop',
  'reforestation': 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
  'ocean-ecosystem': 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&h=600&fit=crop',
  'carbon-capture': 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&h=600&fit=crop',
  'copenhagen-bikes': 'https://images.unsplash.com/photo-1508804052814-cd3ba865a116?w=800&h=600&fit=crop',
  'singapore-farm': 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop',
  'electric-bus': 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=600&fit=crop',
  'water-from-air': 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&h=600&fit=crop',
  'graphene-filter': 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?w=800&h=600&fit=crop',
  'biofilm-reactor': 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
  'composting': 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=800&h=600&fit=crop',
  'edible-packaging': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
  'pyrolysis': 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop'
}

export async function POST(request: Request) {
  try {
    const { topic } = await request.json()

    // Select appropriate content pool
    let contentPool: any[] = []
    if (topic === 'all') {
      Object.values(contentDatabase).forEach(items => {
        contentPool.push(...items)
      })
    } else {
      contentPool = contentDatabase[topic as keyof typeof contentDatabase] || []
    }

    if (contentPool.length === 0) {
      contentPool = contentDatabase['green-tech']
    }

    // Random selection
    const selectedContent = contentPool[Math.floor(Math.random() * contentPool.length)]

    const post = {
      id: Date.now().toString() + Math.random().toString(36).substring(7),
      hook: selectedContent.hook,
      content: selectedContent.content,
      topic: topic === 'all' ? 'sustainability' : topic.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      imageUrl: imageMapping[selectedContent.image] || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
      source: selectedContent.sources?.[0]
    }

    return NextResponse.json(post)
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}
