export function getServiceById(id: string): any {
  const services: Record<string, any> = {
    'study-visa': {
      id: 'study-visa',
      title: 'Study Visa',
      availability: 'global',
    }
  };
  return services[id] || null;
}

