'use client'

import { useState } from 'react'

export default function CoffeeMenu() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const menuItems = {
    espresso: [
      { name: 'Espresso', price: '$3.50', description: 'Rich and bold single shot' },
      { name: 'Doppio', price: '$4.50', description: 'Double shot of espresso' },
      { name: 'Americano', price: '$4.00', description: 'Espresso with hot water' },
      { name: 'Macchiato', price: '$4.25', description: 'Espresso with foam' },
    ],
    coffee: [
      { name: 'Cappuccino', price: '$4.75', description: 'Espresso, steamed milk, foam' },
      { name: 'Latte', price: '$5.00', description: 'Espresso with steamed milk' },
      { name: 'Mocha', price: '$5.50', description: 'Latte with chocolate' },
      { name: 'Flat White', price: '$4.75', description: 'Espresso with microfoam' },
      { name: 'Cortado', price: '$4.50', description: 'Equal parts espresso and milk' },
    ],
    cold: [
      { name: 'Iced Coffee', price: '$4.50', description: 'Cold brew over ice' },
      { name: 'Iced Latte', price: '$5.25', description: 'Espresso, milk, ice' },
      { name: 'Cold Brew', price: '$4.75', description: '24-hour steeped coffee' },
      { name: 'Nitro Cold Brew', price: '$5.50', description: 'Nitrogen-infused cold brew' },
      { name: 'Frappé', price: '$6.00', description: 'Blended iced coffee drink' },
    ],
    specialty: [
      { name: 'Chai Latte', price: '$5.25', description: 'Spiced tea with steamed milk' },
      { name: 'Matcha Latte', price: '$5.50', description: 'Green tea with milk' },
      { name: 'Hot Chocolate', price: '$4.50', description: 'Rich chocolate drink' },
      { name: 'Golden Milk', price: '$5.00', description: 'Turmeric spiced latte' },
    ],
    pastries: [
      { name: 'Croissant', price: '$3.75', description: 'Butter croissant' },
      { name: 'Pain au Chocolat', price: '$4.25', description: 'Chocolate croissant' },
      { name: 'Blueberry Muffin', price: '$3.50', description: 'Fresh baked muffin' },
      { name: 'Almond Biscotti', price: '$3.00', description: 'Italian twice-baked cookie' },
      { name: 'Cinnamon Roll', price: '$4.50', description: 'Glazed cinnamon roll' },
    ]
  }

  const categories = {
    all: 'All Items',
    espresso: 'Espresso',
    coffee: 'Coffee Drinks',
    cold: 'Cold Beverages',
    specialty: 'Specialty Drinks',
    pastries: 'Pastries'
  }

  const getFilteredItems = () => {
    if (selectedCategory === 'all') {
      return Object.entries(menuItems).flatMap(([category, items]) =>
        items.map(item => ({ ...item, category }))
      )
    }
    return menuItems[selectedCategory].map(item => ({ ...item, category: selectedCategory }))
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #2c1810 0%, #4a3428 100%)',
      color: '#f5f5f5',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <header style={{
          textAlign: 'center',
          padding: '40px 20px',
          borderBottom: '2px solid #8b6f47'
        }}>
          <h1 style={{
            fontSize: '3rem',
            margin: '0 0 10px 0',
            fontWeight: '700',
            color: '#f5deb3'
          }}>☕ Artisan Coffee House</h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#d4a574',
            margin: 0
          }}>Handcrafted beverages & fresh pastries</p>
        </header>

        <nav style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          padding: '30px 20px',
          borderBottom: '1px solid #8b6f47'
        }}>
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              style={{
                padding: '12px 24px',
                fontSize: '1rem',
                border: 'none',
                borderRadius: '25px',
                background: selectedCategory === key ? '#d4a574' : '#3d2817',
                color: selectedCategory === key ? '#2c1810' : '#f5deb3',
                cursor: 'pointer',
                fontWeight: selectedCategory === key ? '700' : '500',
                transition: 'all 0.3s ease',
                boxShadow: selectedCategory === key ? '0 4px 12px rgba(212, 165, 116, 0.4)' : 'none'
              }}
              onMouseOver={(e) => {
                if (selectedCategory !== key) {
                  e.target.style.background = '#4a3428'
                }
              }}
              onMouseOut={(e) => {
                if (selectedCategory !== key) {
                  e.target.style.background = '#3d2817'
                }
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '25px',
          padding: '40px 20px'
        }}>
          {getFilteredItems().map((item, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(61, 40, 23, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '25px',
                border: '1px solid #8b6f47',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(212, 165, 116, 0.3)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '10px'
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: '1.4rem',
                  color: '#f5deb3'
                }}>{item.name}</h3>
                <span style={{
                  fontSize: '1.3rem',
                  fontWeight: '700',
                  color: '#d4a574'
                }}>{item.price}</span>
              </div>
              <p style={{
                margin: '0 0 10px 0',
                color: '#c9b896',
                lineHeight: '1.5'
              }}>{item.description}</p>
              <span style={{
                display: 'inline-block',
                padding: '5px 12px',
                background: '#8b6f47',
                borderRadius: '12px',
                fontSize: '0.85rem',
                color: '#f5f5f5',
                textTransform: 'capitalize'
              }}>
                {categories[item.category]}
              </span>
            </div>
          ))}
        </div>

        <footer style={{
          textAlign: 'center',
          padding: '30px 20px',
          borderTop: '1px solid #8b6f47',
          marginTop: '20px'
        }}>
          <p style={{
            margin: '0 0 10px 0',
            color: '#d4a574'
          }}>Open Daily: 7:00 AM - 8:00 PM</p>
          <p style={{
            margin: 0,
            color: '#c9b896',
            fontSize: '0.9rem'
          }}>All drinks available in regular or large sizes • Add extra shot +$1.00</p>
        </footer>
      </div>
    </div>
  )
}
