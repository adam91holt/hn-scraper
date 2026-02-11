export function main(): void {
  console.log('Hello HN');
}

if (require.main === module) {
  main();
}
