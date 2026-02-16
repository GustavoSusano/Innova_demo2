import { NextResponse } from "next/server"

// Simulated existing company data that would come from a database
const empresaData = {
  ruc: "20512345678",
  nombre: "Transportes del Sur S.A.C.",
  vehiculos: [
    {
      id: "v1",
      placa: "ABC-123",
      marca: "Volvo",
      modelo: "FH16",
      tonelaje: 8000,
    },
    {
      id: "v2",
      placa: "DEF-456",
      marca: "Scania",
      modelo: "R500",
      tonelaje: 12000,
    },
    {
      id: "v3",
      placa: "GHI-789",
      marca: "Mercedes-Benz",
      modelo: "Actros",
      tonelaje: 10000,
    },
  ],
  conductores: [
    {
      id: "c1",
      dni: "45678912",
      nombres: "Carlos Alberto",
      apellidos: "Ramirez Torres",
      tipoLicencia: "A-IIIc",
      telefono: "987654321",
    },
    {
      id: "c2",
      dni: "78912345",
      nombres: "Maria Elena",
      apellidos: "Gutierrez Soto",
      tipoLicencia: "A-IIb",
      telefono: "912345678",
    },
  ],
}

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 400))
  return NextResponse.json(empresaData)
}
