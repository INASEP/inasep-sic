                        codigoOferta: parts[3],
                        estado: parseInt(parts[4]) || 1,
                        porcentajeAvance: parseInt(parts[5]) || 0,
                        tiempoConectividad: parseInt(parts[6]) || 0,
                        fechaInicio: parts[7],
                        fechaFin: parts[8],
                        evaluacionFinal: 0,
                        listaModulos: []
                    });
                    count++;
                }
            });
            this.saveData();
            this.closeModal();
            this.renderPage('alumnos');
            this.showToast(`${count} alumnos importados`, 'success');
        };
        reader.readAsText(file);
    }

    viewEnvio(idx) {
        const envio = this.data.envios[idx];
        this.showModal(`Envío #${envio.id_proceso}`, `
            <div class="form-group">
                <label class="form-label">Fecha</label>
                <input type="text" class="form-control" value="${new Date(envio.fecha).toLocaleString('es-CL')}" disabled>
            </div>
            <div class="form-group">
                <label class="form-label">Estado</label>
                <input type="text" class="form-control" value="${envio.status}" disabled>
            </div>
            <div class="form-group">
                <label class="form-label">Respuesta SIC</label>
                <textarea class="form-control" disabled>${envio.respuesta}</textarea>
            </div>
        `);
    }

    clearHistory() {
        if (confirm('¿Limpiar todo el historial?')) {
            this.data.envios = [];
            this.saveData();
            this.renderPage('historial');
        }
    }

    exportData() {
        const blob = new Blob([JSON.stringify(this.data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `INASEP_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.showToast('Backup exportado', 'success');
    }

    // ==================== TOASTS ====================
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
        toast.innerHTML = `
            <i class="fas fa-${icons[type]}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    // ==================== SETUP EVENTS ====================
    setupPageEvents(page) {
        // Eventos específicos por página si son necesarios
    }

    checkFirstRun() {
        if (!this.data.config.rutOtec && !localStorage.getItem('inasep_welcome')) {
            localStorage.setItem('inasep_welcome', 'true');
            this.showModal('Bienvenido a INASEP - Integración SIC', `
                <div class="alert alert-info">
                    <i class="fas fa-shield-alt"></i>
                    <div>
                        <strong>Plataforma de Integración LMS-SIC</strong><br>
                        Versión 2.0 - Agosto 2023 (Instructivo Técnico)
                    </div>
                </div>
                <p style="margin: 1rem 0;">Pasos para comenzar:</p>
                <ol style="margin-left: 1.5rem; line-height: 2;">
                    <li>Configure los datos del OTEC y Token SENCE</li>
                    <li>Agregue los cursos con códigos SIC</li>
                    <li>Importe o registre los alumnos</li>
                    <li>Configure los módulos por curso</li>
                    <li>Genere el JSON y envíe los datos</li>
                </ol>
                <p style="margin-top: 1rem; color: var(--text-muted); font-size: 0.875rem;">
                    Horario de envío oficial: 22:00 - 00:00 hrs (America/Santiago)
                </p>
            `);
        }
    }
}

// Inicializar aplicación
const app = new INASEPApp();

// Cerrar modal al hacer clic fuera
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') app.closeModal();
});
