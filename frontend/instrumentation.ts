import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-web';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { getWebAutoInstrumentations } from '@opentelemetry/auto-instrumentations-web';

// Configure OTLP exporter for Jaeger
const jaegerExporter = new OTLPTraceExporter({
  url: 'http://localhost:14268/api/traces',
});

// Create web tracer provider with span processor
const provider = new WebTracerProvider({
  spanProcessors: [new BatchSpanProcessor(jaegerExporter)],
});

// Register the provider
provider.register();

// Register auto-instrumentations for web
registerInstrumentations({
  instrumentations: [
    getWebAutoInstrumentations({
      // Enable specific instrumentations
      '@opentelemetry/instrumentation-xml-http-request': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-fetch': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-document-load': {
        enabled: true,
      },
      '@opentelemetry/instrumentation-user-interaction': {
        enabled: true,
      },
    }),
  ],
});

export default provider;
