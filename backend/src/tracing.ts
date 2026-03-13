import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

console.log('Initializing OpenTelemetry tracing...');

// Configure OTLP exporter for Jaeger
const jaegerExporter = new OTLPTraceExporter({
  url: 'http://jaeger-collector.istio-system.svc.cluster.local:4318/v1/traces',
});

console.log(
  'OTLP Exporter configured with URL:',
  'http://jaeger-collector.istio-system.svc.cluster.local:4318/v1/traces',
);

// Configure the SDK
const sdk = new NodeSDK({
  serviceName: 'backend-service',
  traceExporter: jaegerExporter,
  instrumentations: [
    getNodeAutoInstrumentations({
      // Enable specific instrumentations
      '@opentelemetry/instrumentation-http': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-express': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-ioredis': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-pg': {
        enabled: true, // PostgreSQL instrumentation
      },
    }),
  ],
});

// Start the SDK
sdk.start();

// Graceful shutdown
process.on('SIGTERM', () => {
  sdk
    .shutdown()
    .then(() => console.log('Tracing terminated'))
    .catch((error) => console.error('Error terminating tracing', error))
    .finally(() => process.exit(0));
});

export default sdk;
