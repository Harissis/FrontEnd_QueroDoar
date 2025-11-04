package com.projetodoacao.querodoar.Controllers;

import com.projetodoacao.querodoar.Model.Doacao;
import com.projetodoacao.querodoar.Repository.DoacaoRepository;
import com.projetodoacao.querodoar.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/doacoes")
@PreAuthorize("hasRole('ADMIN')") // 🔐 garante que apenas admins acessem
public class AdminDoacoesController {

    @Autowired
    private DoacaoRepository doacaoRepository;

    @Autowired
    private UserRepository userRepository;

    // 🔹 1. Listar todas as doações
    @GetMapping
    public ResponseEntity<List<Doacao>> listarTodas() {
        return ResponseEntity.ok(doacaoRepository.findAll());
    }

    // 🔹 2. Buscar doações por CPF
    @GetMapping("/buscar/{cpf}")
    public ResponseEntity<List<Doacao>> buscarPorCpf(@PathVariable String cpf) {
        var user = userRepository.findByCpfCnpj(cpf);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        var doacoes = doacaoRepository.findByUsuario(user);
        return ResponseEntity.ok(doacoes);
    }

    // 🔹 3. Atualizar (editar) uma doação
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarDoacao(@PathVariable Long id, @RequestBody Doacao novaDoacao) {
        return doacaoRepository.findById(id)
                .map(doacao -> {
                    doacao.setDescricao(novaDoacao.getDescricao());
                    doacao.setItem(novaDoacao.getItem());
                    doacao.setQuantidade(novaDoacao.getQuantidade());
                    doacaoRepository.save(doacao);
                    return ResponseEntity.ok("Doação atualizada com sucesso!");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 4. Deletar uma doação
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletarDoacao(@PathVariable Long id) {
        if (!doacaoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        doacaoRepository.deleteById(id);
        return ResponseEntity.ok("Doação deletada com sucesso!");
    }
}
