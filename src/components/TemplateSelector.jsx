import { useInvoice } from '../context/InvoiceContext.jsx'
import Button from './ui/Button.jsx'
import { LogoMark } from './ui/icons.jsx'

const templates = [
  {
    key: 'minimal',
    name: 'Clean',
    description: 'Pure white, text-focused, zero decoration',
    thumbnail: <MinimalThumb />,
  },
  {
    key: 'fresh',
    name: 'Fresh',
    description: 'Light background, soft accent color, modern',
    thumbnail: <FreshThumb />,
  },
  {
    key: 'dark',
    name: 'Dark',
    description: 'Near-black background, high contrast, bold',
    thumbnail: <DarkThumb />,
  },
  {
    key: 'premium',
    name: 'Premium',
    description: 'Navy + gold, editorial, business-grade',
    thumbnail: <PremiumThumb />,
  },
]

function MinimalThumb() {
  return (
    <div style="background:#fff;border:1px solid #e5e7eb;width:100%;height:100%;padding:10px;font-family:Georgia,serif;box-sizing:border-box;">
      <div style="font-size:7px;font-weight:bold;letter-spacing:1px;margin-bottom:4px;">INVOICE</div>
      <div style="height:1px;background:#000;margin-bottom:6px;"></div>
      <div style="display:flex;gap:8px;margin-bottom:6px;">
        <div style="flex:1;">
          <div style="height:4px;background:#d1d5db;border-radius:2px;margin-bottom:2px;width:60%;"></div>
          <div style="height:3px;background:#e5e7eb;border-radius:2px;width:80%;"></div>
        </div>
        <div style="flex:1;">
          <div style="height:4px;background:#d1d5db;border-radius:2px;margin-bottom:2px;width:50%;"></div>
          <div style="height:3px;background:#e5e7eb;border-radius:2px;width:70%;"></div>
        </div>
      </div>
      <div style="height:1px;background:#000;margin-bottom:4px;"></div>
      {[1,2,3].map(i => (
        <div key={i} style="display:flex;gap:4px;margin-bottom:3px;">
          <div style="flex:3;height:3px;background:#e5e7eb;border-radius:2px;"></div>
          <div style="flex:1;height:3px;background:#e5e7eb;border-radius:2px;"></div>
          <div style="flex:1;height:3px;background:#e5e7eb;border-radius:2px;"></div>
        </div>
      ))}
      <div style="height:1px;background:#000;margin-top:4px;margin-bottom:4px;"></div>
      <div style="display:flex;justify-content:flex-end;">
        <div style="height:4px;background:#000;border-radius:2px;width:30%;"></div>
      </div>
    </div>
  )
}

function FreshThumb() {
  return (
    <div style="background:#f4f6f5;width:100%;height:100%;padding:8px;box-sizing:border-box;position:relative;">
      <div style="background:#fff;border-radius:4px;height:100%;padding:8px;box-sizing:border-box;border-left:3px solid #3d7a6e;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div style="height:5px;background:#1a1a1a;border-radius:2px;width:40%;"></div>
          <div style="background:#3d7a6e;border-radius:8px;padding:1px 5px;">
            <div style="height:3px;background:#fff;border-radius:2px;width:24px;"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;margin-bottom:6px;">
          <div style="flex:1;">
            <div style="height:3px;background:#3d7a6e;border-radius:2px;width:30%;margin-bottom:3px;"></div>
            <div style="height:3px;background:#e5e7eb;border-radius:2px;width:70%;margin-bottom:2px;"></div>
            <div style="height:3px;background:#e5e7eb;border-radius:2px;width:50%;"></div>
          </div>
          <div style="flex:1;">
            <div style="height:3px;background:#3d7a6e;border-radius:2px;width:30%;margin-bottom:3px;"></div>
            <div style="height:3px;background:#e5e7eb;border-radius:2px;width:60%;margin-bottom:2px;"></div>
            <div style="height:3px;background:#e5e7eb;border-radius:2px;width:40%;"></div>
          </div>
        </div>
        {[1,2].map((i, idx) => (
          <div key={i} style={`display:flex;gap:4px;margin-bottom:2px;padding:3px;background:${idx % 2 === 0 ? '#f9fafb' : '#fff'};border-radius:2px;`}>
            <div style="flex:3;height:3px;background:#d1d5db;border-radius:2px;margin-top:1px;"></div>
            <div style="flex:1;height:3px;background:#d1d5db;border-radius:2px;margin-top:1px;"></div>
            <div style="flex:1;height:3px;background:#d1d5db;border-radius:2px;margin-top:1px;"></div>
          </div>
        ))}
        <div style="display:flex;justify-content:flex-end;margin-top:4px;">
          <div style="background:#3d7a6e;border-radius:2px;padding:3px 6px;">
            <div style="height:3px;background:#fff;border-radius:2px;width:28px;"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DarkThumb() {
  return (
    <div style="background:#0f1117;width:100%;height:100%;padding:8px;box-sizing:border-box;border-radius:2px;">
      <div style="margin-bottom:6px;">
        <div style="height:6px;background:#fff;border-radius:2px;width:50%;margin-bottom:2px;letter-spacing:2px;"></div>
        <div style="height:3px;background:#6366f1;border-radius:2px;width:30%;"></div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:6px;">
        <div style="flex:1;">
          <div style="height:3px;background:#6366f1;border-radius:2px;width:30%;margin-bottom:3px;"></div>
          <div style="height:3px;background:#2a2d35;border-radius:2px;width:70%;margin-bottom:2px;"></div>
          <div style="height:3px;background:#2a2d35;border-radius:2px;width:50%;"></div>
        </div>
        <div style="flex:1;">
          <div style="height:3px;background:#6366f1;border-radius:2px;width:30%;margin-bottom:3px;"></div>
          <div style="height:3px;background:#2a2d35;border-radius:2px;width:60%;margin-bottom:2px;"></div>
          <div style="height:3px;background:#2a2d35;border-radius:2px;width:40%;"></div>
        </div>
      </div>
      <div style="background:#1c1f2a;border-radius:2px;padding:3px;margin-bottom:2px;">
        <div style="display:flex;gap:4px;">
          <div style="flex:3;height:3px;background:#6366f1;border-radius:2px;margin-top:1px;"></div>
          <div style="flex:1;height:3px;background:#6366f1;border-radius:2px;margin-top:1px;"></div>
          <div style="flex:1;height:3px;background:#6366f1;border-radius:2px;margin-top:1px;"></div>
        </div>
      </div>
      {[1,2].map(i => (
        <div key={i} style="display:flex;gap:4px;margin-bottom:2px;padding:2px 3px;border-bottom:1px solid #2a2d35;">
          <div style="flex:3;height:3px;background:#2a2d35;border-radius:2px;margin-top:1px;"></div>
          <div style="flex:1;height:3px;background:#2a2d35;border-radius:2px;margin-top:1px;"></div>
          <div style="flex:1;height:3px;background:#2a2d35;border-radius:2px;margin-top:1px;"></div>
        </div>
      ))}
      <div style="display:flex;justify-content:flex-end;margin-top:4px;">
        <div style="background:#6366f1;border-radius:2px;padding:3px 6px;">
          <div style="height:3px;background:#fff;border-radius:2px;width:28px;"></div>
        </div>
      </div>
    </div>
  )
}

function PremiumThumb() {
  return (
    <div style="background:#fff;width:100%;height:100%;box-sizing:border-box;overflow:hidden;border-radius:2px;">
      <div style="background:#17263a;padding:8px;position:relative;">
        <div style="height:2px;background:#c9a84c;position:absolute;top:0;left:0;right:0;"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:2px;">
          <div>
            <div style="height:5px;background:#fff;border-radius:2px;width:36px;margin-bottom:2px;font-style:italic;"></div>
            <div style="height:3px;background:#c9a84c;border-radius:2px;width:24px;"></div>
          </div>
          <div style="width:14px;height:14px;background:#c9a84c;border-radius:2px;display:flex;align-items:center;justify-content:center;">
            <div style="height:3px;background:#17263a;width:8px;border-radius:1px;"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;margin-top:4px;">
          <div style="flex:1;">
            <div style="height:3px;background:#8da8c4;border-radius:2px;width:60%;margin-bottom:2px;"></div>
            <div style="height:3px;background:#8da8c4;border-radius:2px;width:40%;"></div>
          </div>
          <div style="flex:1;">
            <div style="height:3px;background:#8da8c4;border-radius:2px;width:50%;margin-bottom:2px;"></div>
            <div style="height:3px;background:#8da8c4;border-radius:2px;width:35%;"></div>
          </div>
        </div>
      </div>
      <div style="padding:6px 8px;">
        {[1,2].map(i => (
          <div key={i} style="display:flex;gap:4px;margin-bottom:3px;border-bottom:1px solid #f0ece4;padding-bottom:3px;">
            <div style="flex:3;height:3px;background:#e5e7eb;border-radius:2px;margin-top:1px;"></div>
            <div style="flex:1;height:3px;background:#e5e7eb;border-radius:2px;margin-top:1px;"></div>
            <div style="flex:1;height:3px;background:#e5e7eb;border-radius:2px;margin-top:1px;"></div>
          </div>
        ))}
        <div style="display:flex;justify-content:flex-end;margin-top:3px;">
          <div style="background:#17263a;border-radius:2px;padding:3px 6px;">
            <div style="height:3px;background:#c9a84c;border-radius:2px;width:28px;"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TemplateSelector({ onSelect }) {
  const { setTemplate } = useInvoice()

  const handleSelect = (key) => {
    setTemplate(key)
    onSelect()
  }

  return (
    <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div class="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[44rem] h-[44rem] bg-brand-100/40 rounded-full blur-3xl" />

      <div class="mb-10 text-center relative">
        <div class="inline-flex mx-auto mb-4">
          <LogoMark size={48} />
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Create an invoice</h1>
        <p class="text-gray-500 text-base">Choose a design to get started</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-5 w-full max-w-4xl relative">
        {templates.map(({ key, name, description, thumbnail }) => (
          <div
            key={key}
            class="bg-white rounded-xl2 border border-gray-200 overflow-hidden shadow-card hover:shadow-card-hover hover:border-brand-300 hover:-translate-y-1 transition duration-200 cursor-pointer group flex flex-col ring-1 ring-transparent hover:ring-brand-200"
            onClick={() => handleSelect(key)}
          >
            <div class="h-40 overflow-hidden border-b border-gray-100">
              {thumbnail}
            </div>
            <div class="p-4 flex flex-col flex-1">
              <div class="font-semibold text-gray-900 text-sm mb-1">{name}</div>
              <div class="text-gray-500 text-xs leading-snug flex-1">{description}</div>
              <Button
                size="sm"
                class="mt-3 w-full"
                onClick={(e) => { e.stopPropagation(); handleSelect(key) }}
              >
                Use this
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
