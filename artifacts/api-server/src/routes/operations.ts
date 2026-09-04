import { and, desc, eq, ilike, or } from "drizzle-orm";
import { Router, type IRouter } from "express";
import { db, activitiesTable, automationsTable, shipmentsTable } from "@workspace/db";
import {
  CreateShipmentBody,
  CreateShipmentResponse,
  GetActivitiesResponse,
  GetDashboardResponse,
  GetShipmentParams,
  GetShipmentResponse,
  ListAutomationsResponse,
  ListShipmentsQueryParams,
  ListShipmentsResponse,
  ToggleAutomationParams,
  ToggleAutomationResponse,
  UpdateShipmentBody,
  UpdateShipmentParams,
  UpdateShipmentResponse,
  ValidateNcmBody,
  ValidateNcmResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const sampleShipments = [
  {
    reference: "IMP-2026-0842",
    supplier: "Nordic Components AB",
    origin: "Gotemburgo, SE",
    destination: "Santos, BR",
    mode: "sea",
    eta: "24 ago 2026",
    status: "customs",
    progress: 76,
    risk: "medium",
    ncm: "8536.50.90",
    value: "184500.00",
    lastEvent: "Aguardando conferência documental",
    containerNumber: "MSCU-482019-6",
    containerType: "40HC",
    sealNumber: "SL-982174",
    grossWeightKg: "12840.50",
    volumeM3: "58.400",
    packageCount: 486,
    inspectionStatus: "checking",
  },
  {
    reference: "IMP-2026-0839",
    supplier: "Shenzhen Precision Ltd.",
    origin: "Shenzhen, CN",
    destination: "Viracopos, BR",
    mode: "air",
    eta: "21 ago 2026",
    status: "attention",
    progress: 61,
    risk: "high",
    ncm: "8471.60.53",
    value: "92800.00",
    lastEvent: "Divergência de descrição no invoice",
    containerNumber: "TEMU-713805-2",
    containerType: "20GP",
    sealNumber: "SL-441920",
    grossWeightKg: "6840.00",
    volumeM3: "27.100",
    packageCount: 214,
    inspectionStatus: "discrepancy",
  },
  {
    reference: "IMP-2026-0827",
    supplier: "Andes Textiles S.A.",
    origin: "Santiago, CL",
    destination: "Itajaí, BR",
    mode: "road",
    eta: "28 ago 2026",
    status: "in_transit",
    progress: 43,
    risk: "low",
    ncm: "6204.62.00",
    value: "41600.00",
    lastEvent: "Em trânsito para o terminal",
    containerNumber: "HLCU-298471-0",
    containerType: "40HC",
    sealNumber: "SL-776301",
    grossWeightKg: "9240.75",
    volumeM3: "49.800",
    packageCount: 362,
    inspectionStatus: "scheduled",
  },
  {
    reference: "IMP-2026-0812",
    supplier: "Milan Industrial Group",
    origin: "Milão, IT",
    destination: "Santos, BR",
    mode: "sea",
    eta: "18 ago 2026",
    status: "delivered",
    progress: 100,
    risk: "low",
    ncm: "8414.80.19",
    value: "215300.00",
    lastEvent: "Desembaraço concluído",
    containerNumber: "CMAU-604219-8",
    containerType: "40GP",
    sealNumber: "SL-118402",
    grossWeightKg: "11260.20",
    volumeM3: "52.650",
    packageCount: 405,
    inspectionStatus: "released",
  },
];

const sampleActivities = [
  { title: "NCM validado com sucesso", description: "8536.50.90 aprovado para IMP-2026-0842", tone: "success" },
  { title: "Atenção necessária", description: "Invoice de IMP-2026-0839 possui divergência", tone: "danger" },
  { title: "Carga atualizada", description: "IMP-2026-0827 avançou para o terminal", tone: "neutral" },
  { title: "Economia identificada", description: "R$ 18.420 em multas evitadas este mês", tone: "warning" },
];

const sampleAutomations = [
  { name: "Alerta de vencimento", description: "Notifica o time 72h antes do prazo aduaneiro.", trigger: "Prazo em menos de 72h", action: "Enviar alerta no Slack", active: true, runs: 38 },
  { name: "Validação automática de NCM", description: "Revisa a classificação sempre que um item é importado.", trigger: "Novo NCM cadastrado", action: "Executar análise de compliance", active: true, runs: 126 },
  { name: "Escalonar divergências", description: "Direciona documentos com inconsistência para o responsável.", trigger: "Risco alto detectado", action: "Criar tarefa para especialista", active: false, runs: 12 },
];

let seedPromise: Promise<void> | undefined;

const ensureSeed = async (): Promise<void> => {
  if (!seedPromise) {
    seedPromise = (async () => {
      const [existing] = await db.select({ id: shipmentsTable.id }).from(shipmentsTable).limit(1);
      if (existing) {
        const shipments = await db.select().from(shipmentsTable);
        const backfill = [
          { containerNumber: "MSCU-482019-6", containerType: "40HC", sealNumber: "SL-982174", grossWeightKg: "12840.50", volumeM3: "58.400", packageCount: 486, inspectionStatus: "checking" },
          { containerNumber: "TEMU-713805-2", containerType: "20GP", sealNumber: "SL-441920", grossWeightKg: "6840.00", volumeM3: "27.100", packageCount: 214, inspectionStatus: "discrepancy" },
          { containerNumber: "HLCU-298471-0", containerType: "40HC", sealNumber: "SL-776301", grossWeightKg: "9240.75", volumeM3: "49.800", packageCount: 362, inspectionStatus: "scheduled" },
          { containerNumber: "CMAU-604219-8", containerType: "40GP", sealNumber: "SL-118402", grossWeightKg: "11260.20", volumeM3: "52.650", packageCount: 405, inspectionStatus: "released" },
        ];
        for (const [index, shipment] of shipments.entries()) {
          if (shipment.containerNumber !== "PENDING") continue;
          const data = backfill[index % backfill.length];
          await db.update(shipmentsTable).set({ ...data, updatedAt: new Date() }).where(eq(shipmentsTable.id, shipment.id));
        }
        return;
      }
      await db.insert(shipmentsTable).values(sampleShipments);
      await db.insert(activitiesTable).values(sampleActivities);
      await db.insert(automationsTable).values(sampleAutomations);
    })();
  }
  try {
    await seedPromise;
  } catch (error) {
    seedPromise = undefined;
    throw error;
  }
};

const toShipment = (row: typeof shipmentsTable.$inferSelect) => ({
  ...row,
  value: Number(row.value),
  grossWeightKg: Number(row.grossWeightKg),
  volumeM3: Number(row.volumeM3),
  updatedAt: row.updatedAt.toISOString(),
});

router.get("/dashboard", async (_req, res): Promise<void> => {
  await ensureSeed();
  const shipments = await db.select().from(shipmentsTable);
  const attentionItems = shipments.filter((item) => item.risk === "high" || item.status === "attention").length;
  const customs = shipments.filter((item) => item.status === "customs").length;
  const response = {
    activeShipments: shipments.filter((item) => item.status !== "delivered").length,
    attentionItems,
    customsClearance: shipments.length ? Math.round(((shipments.length - customs) / shipments.length) * 1000) / 10 : 0,
    avoidedFines: 18420,
    complianceRate: 96.4,
    monthlyTrend: [
      { month: "Mar", value: 88 },
      { month: "Abr", value: 91 },
      { month: "Mai", value: 90 },
      { month: "Jun", value: 94 },
      { month: "Jul", value: 95 },
      { month: "Ago", value: 96.4 },
    ],
    statusBreakdown: [
      { label: "Em trânsito", value: shipments.filter((item) => item.status === "in_transit").length },
      { label: "Aduana", value: customs },
      { label: "Atenção", value: attentionItems },
      { label: "Entregues", value: shipments.filter((item) => item.status === "delivered").length },
    ],
  };
  res.json(GetDashboardResponse.parse(response));
});

router.get("/activities", async (_req, res): Promise<void> => {
  await ensureSeed();
  const activities = await db.select().from(activitiesTable).orderBy(desc(activitiesTable.timestamp)).limit(8);
  res.json(GetActivitiesResponse.parse(activities.map((item) => ({ ...item, timestamp: item.timestamp.toISOString() }))));
});

router.get("/shipments", async (req, res): Promise<void> => {
  await ensureSeed();
  const parsed = ListShipmentsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { status = "all", search } = parsed.data;
  const filters = [];
  if (status !== "all") filters.push(eq(shipmentsTable.status, status));
  if (search) {
    filters.push(or(ilike(shipmentsTable.reference, `%${search}%`), ilike(shipmentsTable.supplier, `%${search}%`)));
  }
  const rows = await db.select().from(shipmentsTable).where(filters.length ? and(...filters) : undefined).orderBy(desc(shipmentsTable.updatedAt));
  res.json(ListShipmentsResponse.parse(rows.map(toShipment)));
});

router.post("/shipments", async (req, res): Promise<void> => {
  const parsed = CreateShipmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [shipment] = await db.insert(shipmentsTable).values({
    ...parsed.data,
    value: String(parsed.data.value),
    grossWeightKg: String(parsed.data.grossWeightKg),
    volumeM3: String(parsed.data.volumeM3),
    status: "in_transit",
    progress: 0,
    risk: "low",
    lastEvent: "Operação criada",
  }).returning();
  res.status(201).json(CreateShipmentResponse.parse(toShipment(shipment)));
});

router.get("/shipments/:id", async (req, res): Promise<void> => {
  const parsed = GetShipmentParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [shipment] = await db.select().from(shipmentsTable).where(eq(shipmentsTable.id, parsed.data.id));
  if (!shipment) {
    res.status(404).json({ error: "Shipment not found" });
    return;
  }
  res.json(GetShipmentResponse.parse(toShipment(shipment)));
});

router.patch("/shipments/:id", async (req, res): Promise<void> => {
  const params = UpdateShipmentParams.safeParse(req.params);
  const body = UpdateShipmentBody.safeParse(req.body);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }
  const [shipment] = await db.update(shipmentsTable).set({ ...body.data, updatedAt: new Date() }).where(eq(shipmentsTable.id, params.data.id)).returning();
  if (!shipment) {
    res.status(404).json({ error: "Shipment not found" });
    return;
  }
  res.json(UpdateShipmentResponse.parse(toShipment(shipment)));
});

router.post("/ncm/validate", async (req, res): Promise<void> => {
  const parsed = ValidateNcmBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const normalized = parsed.data.ncm.replace(/\D/g, "");
  const risk = normalized.startsWith("8471") || normalized.startsWith("8517");
  const result = {
    ncm: parsed.data.ncm,
    status: risk ? "review" : "approved",
    confidence: risk ? 78 : 96,
    summary: risk
      ? "A classificação parece compatível, mas requer revisão de descrição técnica e tratamento administrativo."
      : "A classificação está coerente com a descrição informada e não apresenta alertas críticos.",
    taxes: { ii: risk ? 14 : 12, ipi: risk ? 6.5 : 4, pisCofins: 9.25, icms: 18 },
    alerts: risk
      ? ["Confirmar descrição técnica do produto", "Verificar necessidade de anuência"] 
      : ["Nenhuma pendência crítica encontrada"],
  };
  res.json(ValidateNcmResponse.parse(result));
});

router.get("/automations", async (_req, res): Promise<void> => {
  await ensureSeed();
  const automations = await db.select().from(automationsTable).orderBy(desc(automationsTable.runs));
  res.json(ListAutomationsResponse.parse(automations));
});

router.post("/automations/:id/toggle", async (req, res): Promise<void> => {
  const params = ToggleAutomationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [current] = await db.select().from(automationsTable).where(eq(automationsTable.id, params.data.id));
  if (!current) {
    res.status(404).json({ error: "Automation not found" });
    return;
  }
  const [automation] = await db.update(automationsTable).set({ active: !current.active }).where(eq(automationsTable.id, current.id)).returning();
  res.json(ToggleAutomationResponse.parse(automation));
});

export default router;