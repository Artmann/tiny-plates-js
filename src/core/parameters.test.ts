import { describe, expect, test } from 'bun:test'
import { encodePantryQuery, encodePopularQuery, encodeRecipeFilters, encodeSearchQuery, encodeShoppingList, encodeSimilarQuery } from './parameters.ts'

describe('encodeRecipeFilters', () => {
  test('joins lists with commas and turns numbers into strings', () => {
    const query = encodeRecipeFilters({ cuisine: 'italian', excludeIngredients: ['peanut', 'shrimp'], limit: 20, maxTotalMinutes: 30 })

    expect(query).toEqual({ cuisine: 'italian', excludeIngredients: 'peanut,shrimp', limit: '20', maxTotalMinutes: '30' })
  })

  test('encodes nutrition filters, decimals included', () => {
    const query = encodeRecipeFilters({ maxSalt: 1.5, maxSaturatedFat: 5, minProtein: 30, nutrition: 'high-fiber' })

    expect(query).toEqual({ maxSalt: '1.5', maxSaturatedFat: '5', minProtein: '30', nutrition: 'high-fiber' })
  })

  test('leaves out filters that are not set', () => {
    expect(encodeRecipeFilters({ cuisine: undefined })).toEqual({})
    expect(encodeRecipeFilters()).toEqual({})
  })
})

describe('encodePantryQuery', () => {
  test('encodes the pantry and its options', () => {
    const query = encodePantryQuery({ ingredients: ['egg', 'tomato'], maxMissing: 2, staples: false })

    expect(query).toEqual({ ingredients: 'egg,tomato', maxMissing: '2', staples: 'false' })
  })
})

describe('encodeSearchQuery', () => {
  test('keeps the query as it is', () => {
    const query = encodeSearchQuery({ fields: ['title', 'ingredients'], query: 'pasta, quick' })

    expect(query).toEqual({ fields: 'title,ingredients', query: 'pasta, quick' })
  })
})

describe('encodePopularQuery', () => {
  test('encodes nutrition filters next to the page', () => {
    const query = encodePopularQuery({ limit: 10, maxCalories: 500, minFiber: 8 })

    expect(query).toEqual({ limit: '10', maxCalories: '500', minFiber: '8' })
  })
})

describe('encodeSimilarQuery', () => {
  test('encodes the diet, allergens, limit and nutrition filters', () => {
    const query = encodeSimilarQuery({ diet: 'vegan', limit: 5, maxSugar: 10, without: ['peanuts', 'sesame'] })

    expect(query).toEqual({ diet: 'vegan', limit: '5', maxSugar: '10', without: 'peanuts,sesame' })
  })

  test('sends nothing when nothing is set', () => {
    expect(encodeSimilarQuery()).toEqual({})
  })
})

describe('encodeShoppingList', () => {
  test('pairs each recipe with its servings', () => {
    const query = encodeShoppingList([{ id: 'carbonara', servings: 4 }, { id: 'tiramisu' }])

    expect(query).toEqual({ recipes: 'carbonara:4,tiramisu' })
  })
})
