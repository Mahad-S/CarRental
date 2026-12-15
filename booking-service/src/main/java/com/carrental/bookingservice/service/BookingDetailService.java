package com.carrental.bookingservice.service;

import com.carrental.bookingservice.entity.BookingDetail;
import com.carrental.bookingservice.repository.BookingDetailRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingDetailService {

    private final BookingDetailRepository repository;

    public BookingDetailService(BookingDetailRepository repository) {
        this.repository = repository;
    }

    public List<BookingDetail> getAllDetails() {
        return repository.findAll();
    }

    public BookingDetail getDetailById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking detail not found"));
    }

    public List<BookingDetail> getDetailsByBookingId(Long bookingId) {
        return repository.findByBookingId(bookingId);
    }

    public BookingDetail createDetail(BookingDetail detail) {
        return repository.save(detail);
    }

    public BookingDetail updateDetail(Long id, BookingDetail updatedDetail) {
        BookingDetail detail = getDetailById(id);

        detail.setCarId(updatedDetail.getCarId());
        detail.setDailyPrice(updatedDetail.getDailyPrice());
        detail.setNumberOfDays(updatedDetail.getNumberOfDays());
        detail.setBooking(updatedDetail.getBooking());

        return repository.save(detail);
    }

    public void deleteDetail(Long id) {
        repository.deleteById(id);
    }
}