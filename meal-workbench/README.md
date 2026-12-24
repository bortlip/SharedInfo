# MealWorkbench
A dependency-free static food catalog, recipe calculator, meal assembler and daily planner.

## Use
Open the published site at https://bortlip.github.io/SharedInfo/meal-workbench/ .
Set personal calorie and protein targets in Settings. Choose from 51 expandable food groups, or add meal combinations. Recipe-only ingredients are hidden; extras and toppings have their own filter. Expand groups to select a preparation, set a local default, or adjust oil and butter in supported preparations. Adjust portions and mark items eaten. Recipe scaling supports a measured cooked batch weight and reports nutrition per 100 g. Print catalog, prep reference or individual recipes.

## Data
catalog.json holds 92 base foods, 45 recipes and 14 meal combinations. A recipe ingredient pair is [food id, number of that food's declared serving units]. Recipe totals sum the ingredients, then divide by the chosen yield. All base nutrition numbers are generic estimates, not individually verified USDA records. Replace with documented values from USDA FoodData Central (https://fdc.nal.usda.gov/) or actual product labels before relying on precise counts. Volume-based yields, meat leanness, draining losses and brand differences are uncertain. Apple and blueberry oatmeal now use recovered fruit mix-in recipes; finished volume remains estimated. The ham egg bite is illustrative, while the sausage vegetable cottage cheese egg bites use the recovered recipe. Roast chicken recipes use explicit estimated edible yields. Source filenames identify recovered recipes; original private files are not published. Fiber estimates are included, not complete micronutrient data. The breakfast sandwich, Wegmans hash brown patty, and maple blueberry protein oatmeal meal also retain estimated carbs and fat in the catalog. The new oatmeal recipe assumes four finished cups and combines a cup of oatmeal with a separate estimated 100 kcal/18 g protein scoop; existing generic whey is unchanged; the planner currently totals calories, protein and fiber only.

The published catalog contains generic food and recipe facts, not personal goals, logs or pantry inventories. Personal targets, plans, consumption snapshots, favorites, preparation defaults, cooking fat adjustments, custom foods and saved meals live in browser localStorage. No external scripts, analytics, server or account. Export/import JSON for backups or cross-device transfer. Browser storage is not encrypted and may be cleared. Other scripts on the same origin could access it; do not store sensitive information.

## Development
Serve this directory over HTTP (e.g. python -m http.server 8000); opening index.html directly from disk may prevent JSON fetch or module imports. Run node test.mjs for nutrition and state tests. No build step.
