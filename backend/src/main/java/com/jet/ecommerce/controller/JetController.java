package com.jet.ecommerce.controller;

import com.jet.ecommerce.model.Jet;
import com.jet.ecommerce.repository.JetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jets")
@CrossOrigin(origins = "http://localhost:3000") // Allow Frontend
public class JetController {

    @Autowired
    private JetRepository jetRepository;

    @GetMapping
    public List<Jet> getAllJets() {
        return jetRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Jet> getJetById(@PathVariable Long id) {
        return jetRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
