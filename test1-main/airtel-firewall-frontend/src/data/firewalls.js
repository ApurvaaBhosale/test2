export const firewalls = [
  {
    name: 'FW-1',
    zone: 'us-east-1',
    status: 'Healthy',
    ports: '80, 443',
  },
  {
    name: 'FW-2',
    zone: 'eu-west-1',
    status: 'Down',
    ports: '22',
  },
  {
    name: 'FW-3',
    zone: 'ap-south-1',
    status: 'Rule Missing',
    ports: '8080',
  },
  {
    name: 'FW-4',
    zone: 'ap-south-1',
    status: 'Healing',
    ports: '3000',
  },
];