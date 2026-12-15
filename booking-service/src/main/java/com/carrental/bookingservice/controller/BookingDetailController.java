package com.carrental.bookingservice.controller;

import com.carrental.bookingservice.entity.BookingDetail;
import com.carrental.bookingservice.service.BookingDetailService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/booking-details")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingDetailController {

    private final BookingDetailService service;

    public BookingDetailController(BookingDetailService service) {
        this.service = service;
    }

    @GetMapping
    public List<BookingDetail> getAllDetails() {
        return service.getAllDetails();
    }

    @GetMapping("/{id}")
    public BookingDetail getDetailById(@PathVariable Long id) {
        return service.getDetailById(id);
    }

    @GetMapping("/booking/{bookingId}")
    public List<BookingDetail> getDetailsByBookingId(
            @PathVariable Long bookingId) {
        return service.getDetailsByBookingId(bookingId);
    }

    @PostMapping
    public BookingDetail createDetail(@RequestBody BookingDetail detail) {
        return service.createDetail(detail);
    }

    @PutMapping("/{id}")
    public BookingDetail updateDetail(@PathVariable Long id,
                                      @RequestBody BookingDetail detail) {
        return service.updateDetail(id, detail);
    }

    @DeleteMapping("/{id}")
    public void deleteDetail(@PathVariable Long id) {
        service.deleteDetail(id);
    }
}