import { offerings } from './content';
import { products } from './products';
import { droneApplications } from './drone-applications';
export const contactSolutions = [
  ...new Set([
    ...offerings.map((item) => item.name),
    ...products.map((item) => item.name),
    ...droneApplications.map((item) => item.name),
    'Productos',
  ]),
];
export function isContactSolution(value: string) {
  return value === '' || contactSolutions.includes(value);
}
