import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import telegram from '@/img/telegram.png'
import type { Breed, Category } from '@/types'

export default function Header() {
    const [categories, setCategories] = useState<Category[]>([])
    const [breeds, setBreeds] = useState<Breed[]>([])
    const [menuOpen, setMenuOpen] = useState(false)

    const router = useRouter()

    useEffect(() => {
        axios.get(`https://api.thecatapi.com/v1/categories?page=0&limit=15&api_key=${process.env.NEXT_PUBLIC_CAT_API}`).then((res) => {
            setCategories(res.data)
        })
        axios.get(`https://api.thecatapi.com/v1/breeds?page=0&limit=100&api_key=${process.env.NEXT_PUBLIC_CAT_API}`).then((res) => {
            setBreeds(res.data)
        })
    }, [])

    // Close the mobile menu whenever the route changes.
    // biome-ignore lint/correctness/useExhaustiveDependencies: router.asPath is the trigger, not a value read inside
    useEffect(() => {
        setMenuOpen(false)
    }, [router.asPath])

    return (
        <header className="header">
            <div className="header__container">
                <div className="header__logo">
                    <Link href="/">OnlyCats</Link>

                    <button
                        type="button"
                        className="header__toggle"
                        aria-expanded={menuOpen}
                        aria-controls="header-categories"
                        aria-label="Menu"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span className="header__toggle__bar" />
                        <span className="header__toggle__bar" />
                        <span className="header__toggle__bar" />
                    </button>
                </div>

                <div id="header-categories" className={`header__categories${menuOpen ? ' is-open' : ''}`}>
                    {categories.length > 0 && (
                        <nav aria-label="Categories">
                            <ul className="header__categories__list">
                                {categories.map((cat: Category) => (
                                    <li key={cat.id}>
                                        <Link href={`/category/${cat.id}`} className={router.asPath === `/category/${cat.id}` ? 'is-active' : ''}>
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link href="https://t.me/+C6ZhfIzJVL84M2M0" target="_blank" rel="noreferrer">
                                        <Image src={telegram} height="20" width="20" alt="Telegram" title="Join the Telegram channel" />
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>

                <div className="header__breeds">
                    {breeds.length > 0 && (
                        <nav aria-label="Breeds">
                            <ul className="header__breeds__list">
                                {breeds.map((breed: Breed) => (
                                    <li key={breed.id}>
                                        <Link href={`/breed/${breed.id}`} className={router.asPath === `/breed/${breed.id}` ? 'is-active' : ''}>
                                            {breed.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </div>
            </div>
        </header>
    )
}
