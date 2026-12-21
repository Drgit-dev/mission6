import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NewPlaybookForm } from "./NewPlaybookForm";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

describe("NewPlaybookForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("muestra errores de validación si el formulario está vacío", async () => {
    const user = userEvent.setup();
    render(<NewPlaybookForm />);

    await user.click(screen.getByRole("button", { name: /publicar/i }));

    expect(await screen.findByText(/título demasiado corto/i)).toBeInTheDocument();
    expect(screen.getByText(/al menos 10 caracteres/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("envía el POST y muestra estado de éxito", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: { slug: "x" } }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<NewPlaybookForm />);

    await user.type(screen.getByPlaceholderText("Título"), "Feature flags sin miedo");
    await user.type(
      screen.getByPlaceholderText("Resumen"),
      "Reglas claras para no acumular deuda con los flags."
    );
    await user.type(
      screen.getByPlaceholderText(/Contenido/),
      "Cada flag nace con fecha de caducidad y si a los 30 días no se ha eliminado entra en revisión semanal de deuda técnica."
    );
    await user.type(screen.getByPlaceholderText("Autor"), "Marcos Ruiz");

    await user.click(screen.getByRole("button", { name: /publicar/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/playbooks",
        expect.objectContaining({ method: "POST" })
      );
    });
    expect(await screen.findByRole("status")).toHaveTextContent(/publicado/i);
  });

  it("muestra el error del servidor si el POST falla", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Ya existe un playbook con ese slug" }),
      })
    );

    const user = userEvent.setup();
    render(<NewPlaybookForm />);

    await user.type(screen.getByPlaceholderText("Título"), "Feature flags sin miedo");
    await user.type(
      screen.getByPlaceholderText("Resumen"),
      "Resumen suficientemente largo para pasar."
    );
    await user.type(
      screen.getByPlaceholderText(/Contenido/),
      "Cada flag nace con fecha de caducidad y si a los 30 días no se ha eliminado entra en revisión."
    );
    await user.type(screen.getByPlaceholderText("Autor"), "Marcos Ruiz");

    await user.click(screen.getByRole("button", { name: /publicar/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/ya existe/i);
  });
});