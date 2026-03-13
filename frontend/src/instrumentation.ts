import { WebTracerProvider, BatchSpanProcessor } from '@opentelemetry/sdk-trace-web';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { getWebAutoInstrumentations } from '@opentelemetry/auto-instrumentations-web';

// Configure OTLP exporter for web (sends traces to Jaeger via OTLP protocol)
const otlpExporter = new OTLPTraceExporter({
  url: 'http://localhost:4318/v1/traces',
});

// Create web tracer provider with span processor
const provider = new WebTracerProvider({
  spanProcessors: [new BatchSpanProcessor(otlpExporter)],
});

// Register provider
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
