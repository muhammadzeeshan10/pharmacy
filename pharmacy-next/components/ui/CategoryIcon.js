"use client"

import Image from 'next/image'

const CATEGORY_IMAGES = {
    'food-beverages': '/images/categories/food-beverages.jpg',
    'medicine': '/images/categories/medicine.jpg',
    'mart': '/images/categories/mart.jpg',
    'personal-care': '/images/categories/personal-care.jpg',
    'sexual-wellness': '/images/categories/sexual-wellness.jpg',
    'baby-care': '/images/categories/baby-care.jpg',
    'multivitamins-supplements': '/images/categories/multivitamins-supplements.jpg',
    'herbal-medicine': '/images/categories/herbal-medicine.jpg',
}

/**
 * Renders a category image when available (from category.image or mapped slug),
 * falling back to the category's first letter.
 */
export default function CategoryIcon({
    category,
    className = '',
    letterClassName = 'text-xl md:text-3xl font-black text-primary',
    sizes = '80px',
}) {
    const src = category?.image || CATEGORY_IMAGES[category?.slug]

    return (
        <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
            {src ? (
                <Image
                    src={src}
                    alt={category?.name || 'Category'}
                    fill
                    sizes={sizes}
                    className="object-cover"
                />
            ) : (
                <span className={letterClassName}>
                    {category?.name?.charAt(0)}
                </span>
            )}
        </div>
    )
}
